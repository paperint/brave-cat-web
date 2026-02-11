import { PrismaAdapter } from "@auth/prisma-adapter";
import bcrypt from "bcrypt";
import { AuthOptions } from "next-auth";
import { Adapter } from "next-auth/adapters";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

import { MSG_ERROR_500 } from "@/constant/message";
import { db } from "@/lib/db";
import { generateAccessToken, generateRefreshToken } from "./tokens";

interface UserSession {
  type: string;
  name: string;
  email?: string;
  role?: string;
}

export const authOptions: AuthOptions = {
  adapter: PrismaAdapter(db) as Adapter,
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "john@doe.com" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        if (!credentials) return null;

        const type = req.body?.type;
        const name = req.body?.name;
        const uuid = req.body?.uuid;
        const device = req.body?.device;
        const deviceId = req.body?.deviceId;

        if (type === "admin") {
          const adminUser = await db.adminUser.findUnique({
            where: { email: credentials.email },
          });

          if (
            adminUser &&
            (await bcrypt.compare(credentials.password, adminUser.password))
          ) {
            return {
              id: adminUser.id,
              name: adminUser.name,
              email: adminUser.email,
              role: adminUser.role,
              // provider: 'credential',
            };
          } else {
            throw new Error("Invalid email or password");
          }
        }

        if (type === "guest") {
          const guestUser = await db.guestUser.findUnique({
            where: { name: name },
          });

          if (guestUser) {
            return {
              id: guestUser.id,
              name: guestUser.name,
            };
          } else if (name !== "") {
            const res = await db.guestUser.create({
              data: {
                name: name,
                uuid: uuid,
                device: device,
                deviceId: deviceId,
              },
            });

            if (res) {
              return {
                id: res.id,
                name: res.name,
              };
            } else {
              throw new Error(MSG_ERROR_500);
            }
          }
        }

        throw new Error("Invalid data.");
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
      // authorization: {
      //   params: {
      //     scope: 'openid profile email https://www.googleapis.com/auth/user.birthday.read',
      //   },
      // },
      profile(profile, tokens) {
        return {
          id: profile.sub,
          name: `${profile.given_name} ${profile.family_name}`,
          email: profile.email,
          image: profile.picture,
          deviceId: profile.deviceId,
          // provider: 'google',
        };
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    jwt: async ({ token, user }) => {
      // console.log('user: ', user);
      // console.log('token: ', token);

      if (user) {
        token.id = user.id;
        token.name = user.name;
        // @ts-ignore
        token.role = user.role ? user.role : "user";
        // @ts-ignore
        token.access_token = generateAccessToken(user);
        // @ts-ignore
        token.refresh_token = generateRefreshToken(user);
      }

      return token;
    },
    session: async ({ session, token }) => {
      // console.log('session: ', session);
      // console.log('token: ', token);

      if (session.user) {
        // @ts-ignore
        session.user.id = token.id;
        session.user.name = token.name;
        session.user.image = token.picture;

        // @ts-ignore
        session.access_token = token.access_token;
        // @ts-ignore
        session.refresh_token = token.refresh_token;
      }
      return session;
    },
  },
};

declare module "next-auth" {
  interface Session {
    error?: "RefreshAccessTokenError";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    // provider: string;
    access_token: string;
    expires_at: number;
    refresh_token: string;
    error?: "RefreshAccessTokenError";
  }
}
