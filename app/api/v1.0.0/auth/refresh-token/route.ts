import jwt from "jsonwebtoken";
import { NextRequest, NextResponse } from "next/server";

import { MSG_ERROR_401, MSG_ERROR_401_OLD_DEVICE } from "@/constant/message";
import {
  generateResponse,
  handleExaption,
  validateFields,
} from "@/lib/api-utils";
import { db } from "@/lib/db";
import { verifyRefreshToken } from "@/lib/token-verification";
import { generateAccessToken, generateRefreshToken } from "@/lib/tokens";

const ACCESS_TOKEN_SECRET =
  process.env.ACCESS_TOKEN_SECRET ?? "youraccesstokensecret";
const REFRESH_TOKEN_SECRET =
  process.env.REFRESH_TOKEN_SECRET ?? "yourrefreshtokensecret";

export async function POST(req: NextRequest) {
  try {
    const _res = generateResponse();
    let params = await req.json();

    if (typeof params === "string") {
      params = JSON.parse(params);
    }

    const fieldsValidation = [{ name: "token", type: "string" }];
    const validation = validateFields(params, fieldsValidation);

    if (!validation.success) {
      _res.message = MSG_ERROR_401;
      return NextResponse.json(_res, { status: 401 });
    }

    const account = await verifyRefreshToken(params.token);
    if (account === null || account === undefined) {
      _res.message = MSG_ERROR_401;
      return NextResponse.json(_res, { status: 401 });
    }

    let user;
    // @ts-ignore
    if (account?.email) {
      user = await db.user.findUnique({
        // @ts-ignore
        where: { email: account?.email },
        select: { deviceId: true },
      });
      // @ts-ignore
    } else if (account?.name) {
      user = await db.guestUser.findUnique({
        // @ts-ignore
        where: { name: account?.name },
        select: { deviceId: true },
      });
    }

    // @ts-ignore
    if (user?.deviceId !== account?.deviceId) {
      _res.success = false;
      _res.message = MSG_ERROR_401_OLD_DEVICE;
      _res.data = {};
      return NextResponse.json(_res, { status: 401 });
    }

    let isVerify = false;
    try {
      jwt.verify(
        params.token,
        REFRESH_TOKEN_SECRET,
        (err: any, decoded: any) => {
          if (decoded) {
            isVerify = true;
          }
        },
      );
    } catch (err) {
      console.error("Refresh Token JWT Error: ", err);
    }

    if (isVerify) {
      _res.success = true;
      _res.message = "Success";
      _res.data = {
        accessToken: generateAccessToken(params, account),
        refreshToken: generateRefreshToken(params, account),
      };
      return NextResponse.json(_res, { status: 201 });
    } else {
      _res.message = MSG_ERROR_401;
      return NextResponse.json(_res, { status: 401 });
    }
  } catch (error) {
    const _res = handleExaption(error);
    return NextResponse.json(_res, { status: 500 });
  }
}
