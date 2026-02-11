import jwt from "jsonwebtoken";

const ACCESS_TOKEN_SECRET =
  process.env.ACCESS_TOKEN_SECRET || "youraccesstokensecret";
const REFRESH_TOKEN_SECRET =
  process.env.REFRESH_TOKEN_SECRET || "yourrefreshtokensecret";

interface User {
  //   id: number;
  //   name: string;
  type: string;
  name: string;
  deviceId: string;
  email?: string;
  uuid?: string;
}

export function generateAccessToken(user: User, account?: any): string {
  if (account) {
    delete account["iat"];
    delete account["exp"];
  }

  const payload = {
    sub: user.type,
    name: user.name,
    deviceId: user?.deviceId,
    email: user?.email,
    uuid: user?.uuid,
    ...account,
  };
  const options = { expiresIn: 180 * 60 }; // access token จะหมดอายุใน 180 นาที
  // const options = { expiresIn: '2m' }; // access token จะหมดอายุใน 2 นาที
  return jwt.sign(payload, ACCESS_TOKEN_SECRET, options);
}

export function generateRefreshToken(user: User, account?: any): string {
  if (account) {
    delete account["iat"];
    delete account["exp"];
  }

  const payload = { ...user, sub: user.name, ...account };
  const options = { expiresIn: 30 * 24 * 60 * 60 }; // refresh token จะหมดอายุใน 30 วัน
  return jwt.sign(payload, REFRESH_TOKEN_SECRET, options);
}
