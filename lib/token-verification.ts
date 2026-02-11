import { OAuth2Client } from "google-auth-library";
import jwt from "jsonwebtoken";
import { getToken } from "next-auth/jwt";
import { headers } from "next/headers";
import { NextRequest } from "next/server";
import { db } from "./db";

const secret = process.env.NEXTAUTH_SECRET;
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const ACCESS_TOKEN_SECRET =
  process.env.ACCESS_TOKEN_SECRET || "youraccesstokensecret";
const REFRESH_TOKEN_SECRET =
  process.env.REFRESH_TOKEN_SECRET || "yourrefreshtokensecret";

const checkTokenExpired = async (accessToken: string): Promise<boolean> => {
  try {
    const response = await fetch(
      `https://www.googleapis.com/oauth2/v1/tokeninfo?access_token=${accessToken}`,
    );
    const data = await response.json();

    if (data.error) {
      console.error("Token is invalid or expired", data.error);
      return true; // Token is invalid or expired
    }

    // Token is valid
    return false;
  } catch (error) {
    console.error("Error checking token", error);
    return true; // Assume token is invalid if there is an error
  }
};

const refreshAccessToken = async (
  refreshToken: string,
): Promise<{ accessToken: string; expires_in: number }> => {
  try {
    const response = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        client_id: process.env.CLIENT_ID!,
        client_secret: process.env.CLIENT_SECRET!,
        refresh_token: refreshToken,
        grant_type: "refresh_token",
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to refresh access token");
    }

    return {
      accessToken: data.access_token,
      expires_in: data.expires_in,
    };
  } catch (error) {
    console.error("Error refreshing access token", error);
    throw error;
  }
};

export async function verifyTokenWithGoogle(token: string) {
  const client = new OAuth2Client();
  const ticket = await client.verifyIdToken({
    idToken: token,
    audience: GOOGLE_CLIENT_ID,
  });
  const payload = ticket.getPayload();

  if (payload) {
    // const userid = payload['sub'];
    // console.log('userid: ', userid);

    return payload;
  }

  return null;
}

// export async function verifyTokenWithCredentials(req: NextRequest) {
//   const token = await getToken({ req, secret });
//   console.log('verifyTokenWithCredentials token: ', token);

//   if (token) {
//     return token;
//   }

//   return null;
// }
export async function verifyTokenWithCredentials(decoded: { exp: number }) {
  const { exp } = decoded;

  if (exp * 1000 >= new Date().getTime()) {
    return decoded;
  }

  return null;
}

export const isExpired = (exp: number) => {
  // console.log('exp * 1000:           ', dayjs(exp * 1000).format('HH:mm:ss'));
  // console.log('new Date().getTime(): ', dayjs(new Date()).format('HH:mm:ss'));

  if (Date.now() <= exp * 1000) {
    return false;
  }

  // if (exp > 0 && exp * 1000 >= new Date().getTime()) {
  //   return false;
  // }

  return true;
};

export async function verifyToken(req: NextRequest) {
  const headersList = await headers();
  const authorization = headersList.get("Authorization");
  const token = authorization?.replace("Bearer ", "") ?? "";

  // console.debug('================================');
  // console.debug('token: ', token);
  // console.debug('--------------------------------');

  let account;
  try {
    // account = await verifyTokenWithGoogle(token).catch((error) => {
    //   // console.error('Google Token Expired: ', error);
    //   // return error;
    // });

    // if (account) {
    //   return account;
    // }

    // user signin  with nex-auth
    let decoded = await getToken({ req, secret });

    if (!decoded) {
      // user signin  with credential
      try {
        // @ts-ignore
        decoded = jwt.verify(
          token,
          ACCESS_TOKEN_SECRET,
          function (err, _decoded) {
            return _decoded;
          },
        );
      } catch (err) {
        console.error("JWT Error: ", err);
      }
    }

    // const isDeviceVerified = await verifyDeviceId(decoded);

    // if (!isDeviceVerified) {
    //   return;
    // }

    // @ts-ignore
    const { exp } = decoded;

    if (!isExpired(exp ?? 0)) {
      return decoded;
    } else {
      console.error("Token Expired!");
      return;
    }
  } catch (error) {
    console.log("Verify Token");
    console.log("catch error: ", error);
    return;
  }
}

export const verifyDeviceId = async (data: any) => {
  // const account = await verifyToken(req);

  const { email, name } = data;

  let user;
  if (email) {
    user = await db.user.findUnique({
      where: {
        email: email,
      },
    });
  } else {
    user = await db.guestUser.findUnique({
      where: {
        name: name,
      },
    });
  }

  if (user?.device === "Web") {
    return true;
  } else if (user?.deviceId === data.deviceId) {
    return true;
  } else {
    return false;
  }
};

export const verifyDevice = async (req: NextRequest, account: any) => {
  // console.log("verifyDevice");
  // console.log("req: ", req);
  // console.log("account: ", account);

  let params = await req.json();

  if (typeof params === "string") {
    params = JSON.parse(params);
  }

  const { email, name } = params;

  let user;

  if (email) {
    user = await db.user.findUnique({
      where: {
        email: email,
      },
      select: {
        deviceId: true,
      },
    });
  } else if (name) {
    user = await db.guestUser.findUnique({
      where: {
        name: name,
      },
      select: {
        deviceId: true,
      },
    });
  }

  if (user?.deviceId === account.deviceId) {
    return true;
  } else {
    return false;
  }
};

export const verifyAdmin = async (req: NextRequest) => {
  const account = await verifyToken(req);

  if (!account) {
    return false;
  }

  const isAdminUser = await db.adminUser.findUnique({
    where: {
      email: account?.email ?? "",
    },
  });

  if (!isAdminUser) {
    return false;
  }

  return true;
};

export async function verifyRefreshToken(token: string) {
  try {
    // @ts-ignore
    const decoded = jwt.verify(
      token,
      REFRESH_TOKEN_SECRET,
      function (err, _decoded) {
        return _decoded;
      },
    );

    return decoded;
  } catch (err) {
    console.error("JWT Error: ", err);
    return;
  }
}

export async function verifyUser(req: NextRequest) {
  const headersList = await headers();
  const authorization = headersList.get("Authorization");
  const token = authorization?.replace("Bearer ", "") ?? "";

  // console.debug('================================');
  // console.debug('token: ', token);
  // console.debug('--------------------------------');

  let account;
  try {
    // account = await verifyTokenWithGoogle(token).catch((error) => {
    //   // console.error('Google Token Expired: ', error);
    //   // return error;
    // });

    // if (account) {
    //   return account;
    // }

    // user signin  with nex-auth
    let decoded = await getToken({ req, secret });

    if (!decoded) {
      // user signin  with credential
      try {
        // @ts-ignore
        decoded = jwt.verify(
          token,
          REFRESH_TOKEN_SECRET,
          function (err, _decoded) {
            return _decoded;
          },
        );

        // @ts-ignore
        delete decoded["iat"];
        // @ts-ignore
        delete decoded["exp"];
      } catch (err) {
        console.error("JWT Error: ", err);
      }
    }

    return decoded;
  } catch (error) {
    console.log("Verify User");
    console.log("catch error: ", error);
  }
}
