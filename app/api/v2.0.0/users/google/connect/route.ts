import { NextRequest, NextResponse } from "next/server";

import {
  MSG_ERROR_401,
  MSG_ERROR_401_OLD_DEVICE,
  MSG_ERROR_500,
} from "@/constant/message";
import {
  generateResponse,
  handleExaption,
  validateFields,
} from "@/lib/api-utils";
import { db } from "@/lib/db";
import { verifyToken } from "@/lib/token-verification";
import { generateAccessToken, generateRefreshToken } from "@/lib/tokens";

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponse();
    const account = await verifyToken(req);
    if (!account) {
      _res["message"] = MSG_ERROR_401;

      return NextResponse.json(_res, { status: 401 });
    }

    // @ts-ignore
    const { uuid } = account;

    let params = await req.json();

    if (typeof params === "string") {
      params = JSON.parse(params);
    }

    const fieldsValidation = [
      { name: "name", type: "string" },
      { name: "email", type: "string" },
      { name: "device", type: "string" },
    ];
    const validation = validateFields(params, fieldsValidation);

    if (uuid && validation.success) {
      let guestUser = await db.guestUser.findUnique({
        where: {
          uuid: uuid as string,
        },
        include: {
          playerData: {
            select: {
              id: true,
            },
          },
          playerWorld: {
            select: {
              id: true,
            },
          },
          playerWeapon: {
            select: {
              id: true,
            },
          },
          gameTransactions: {
            select: {
              id: true,
            },
          },
        },
      });

      // @ts-ignore
      if (guestUser?.deviceId !== account.deviceId) {
        _res["success"] = false;
        _res["message"] = MSG_ERROR_401_OLD_DEVICE;
        _res["data"] = {};
        return NextResponse.json(_res, { status: 401 });
      }

      if (guestUser) {
        const userExit = await db.user.findUnique({
          where: {
            email: params.email,
          },
        });

        if (userExit) {
          _res["success"] = true;
          _res["message"] = "This email is already in use.";
          _res["data"] = {
            accessToken: generateAccessToken(params),
            refreshToken: generateRefreshToken(params),
          };
          return NextResponse.json(_res, { status: 201 });
        }

        const user = await db.user.create({
          data: params,
        });

        await db.playerData.update({
          where: {
            id: guestUser.playerData[0].id,
          },
          data: {
            userId: user.id,
            guestUserId: null,
          },
        });

        guestUser.playerWorld.map(async (world) => {
          return await db.playerWorld.update({
            where: {
              id: world.id,
            },
            data: {
              userId: user.id,
              guestUserId: null,
            },
          });
        });

        guestUser.playerWeapon.map(async (weapon) => {
          return await db.playerWeapon.update({
            where: {
              id: weapon.id,
            },
            data: {
              userId: user.id,
              guestUserId: null,
            },
          });
        });

        guestUser.gameTransactions.map(async (gameTrans) => {
          return await db.gameTransactions.update({
            where: {
              id: gameTrans.id,
            },
            data: {
              userId: user.id,
              guestUserId: null,
            },
          });
        });

        if (user) {
          _res["success"] = true;
          _res["message"] = "User created";
          _res["data"] = {
            accessToken: generateAccessToken(params),
            refreshToken: generateRefreshToken(params),
          };
          return NextResponse.json(_res, { status: 201 });
        } else {
          _res["message"] = MSG_ERROR_500;
          return NextResponse.json(_res, { status: 201 });
        }
      }
    } else {
      _res["message"] = validation.message;

      return NextResponse.json(_res, { status: 201 });
    }
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
