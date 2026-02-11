import { NextRequest, NextResponse } from "next/server";

import {
  MSG_ERROR_401,
  MSG_ERROR_401_OLD_DEVICE,
  MSG_ERROR_USER_NOT_FOUND,
} from "@/constant/message";
import { generateResponse, handleExaption } from "@/lib/api-utils";
import { db } from "@/lib/db";
import { verifyToken } from "@/lib/token-verification";

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponse();

    const account = await verifyToken(req);

    if (!account) {
      _res["message"] = MSG_ERROR_401;

      return NextResponse.json(_res, { status: 401 });
    }

    const { email, name } = account;

    let user;

    if (email) {
      user = await db.user.findUnique({
        where: {
          email: email,
        },
        include: {
          playerData: {
            select: {
              level: true,
              exp: true,
              gold: true,
              star: true,
              kill: true,
              purchase: true,
              specialPack: true,
              currentWorld: true,
              currentStage: true,
            },
          },
          playerWorld: {
            select: {
              id: true,
              name: true,
              stages: true,
            },
          },
          playerWeapon: {
            select: {
              id: true,
              name: true,
              level: true,
              exp: true,
            },
          },
        },
      });
    } else if (name) {
      user = await db.guestUser.findUnique({
        where: {
          name: name,
        },
        include: {
          playerData: {
            select: {
              level: true,
              exp: true,
              gold: true,
              star: true,
              kill: true,
              purchase: true,
              specialPack: true,
              currentWorld: true,
              currentStage: true,
            },
          },
          playerWorld: {
            select: {
              id: true,
              name: true,
              stages: true,
            },
          },
          playerWeapon: {
            select: {
              id: true,
              name: true,
              level: true,
              exp: true,
            },
          },
        },
      });
    }

    // @ts-ignore
    if (user?.deviceId !== account.deviceId) {
      _res["success"] = false;
      _res["message"] = MSG_ERROR_401_OLD_DEVICE;
      _res["data"] = {};
      return NextResponse.json(_res, { status: 401 });
    }

    if (user?.playerData.length === 0) {
      _res["message"] = _res["message"] = MSG_ERROR_USER_NOT_FOUND;
      return NextResponse.json(_res, { status: 201 });
    }

    let playerData;

    if (!user || user.status !== "ACTIVE") {
      _res["message"] = _res["message"] = MSG_ERROR_USER_NOT_FOUND;
      return NextResponse.json(_res, { status: 201 });
    }

    playerData = {
      id: user.id,
      name: user.name,
      // @ts-ignore
      email: user.email ?? "",
      // @ts-ignore
      uuid: user.uuid ?? "",
      level: user.playerData[0].level,
      exp: user.playerData[0].exp,
      gold: user.playerData[0].gold,
      star: user.playerData[0].star,
      kill: user.playerData[0].kill,
      specialPack: user.playerData[0].specialPack,
      purchase: user.playerData[0].purchase,
      currentWorld: user.playerData[0].currentWorld,
      currentStage: user.playerData[0].currentStage,
      world: user.playerWorld,
      weapons: user.playerWeapon,
    };

    _res["success"] = true;
    _res["message"] = "Success";
    _res["data"] = playerData;

    return NextResponse.json(_res, { status: 201 });

    // const query: any = {
    //   where: {
    //     code: {
    //       contains: code ?? '',
    //     },
    //     ...(status === 'ACTIVE'
    //       ? {
    //           expiredAt: {
    //             gte: new Date(),
    //           },
    //         }
    //       : status === 'EXPIRED'
    //       ? {
    //           expiredAt: {
    //             lte: new Date(),
    //           },
    //         }
    //       : status === 'USED'
    //       ? {
    //           email: {
    //             not: null,
    //           },
    //         }
    //       : {}),
    //   },
    // };
  } catch (error) {
    const _res = handleExaption(error);
    _res["data"] = [];
    return NextResponse.json(_res, { status: 201 });
  }
}
