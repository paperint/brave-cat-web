import { NextRequest, NextResponse } from "next/server";

import {
  MSG_ERROR_401,
  MSG_ERROR_401_OLD_DEVICE,
  MSG_ERROR_USER_NOT_FOUND,
} from "@/constant/message";
import {
  generateResponse,
  handleExaption,
  validateFields,
} from "@/lib/api-utils";
import { db } from "@/lib/db";
import { toNumberFormat } from "@/lib/number";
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

    let params = await req.json();

    if (typeof params === "string") {
      params = JSON.parse(params);
    }

    const { device } = params;
    let fieldsValidation = [
      { name: "packId", type: "string" },
      { name: "device", type: "string" },
    ];

    const validation = validateFields(params, fieldsValidation);

    if (validation.success) {
      let user;
      let guestUser;

      if (email) {
        user = await db.user.findUnique({
          where: {
            email: email,
          },
          include: {
            playerData: {
              select: {
                id: true,
                gold: true,
                purchase: true,
                currentWorld: true,
              },
            },
          },
        });
      } else if (name) {
        guestUser = await db.guestUser.findUnique({
          where: {
            name: name,
          },
          include: {
            playerData: {
              select: {
                id: true,
                gold: true,
                purchase: true,
                currentWorld: true,
              },
            },
          },
        });
      }

      console.log("user: ", user);
      console.log("guestUser: ", guestUser);

      // @ts-ignore
      if (user && user?.deviceId !== account.deviceId) {
        _res["success"] = false;
        _res["message"] = MSG_ERROR_401_OLD_DEVICE;
        _res["data"] = {};
        return NextResponse.json(_res, { status: 401 });
      }

      // @ts-ignore
      if (guestUser && guestUser?.deviceId !== account.deviceId) {
        _res["success"] = false;
        _res["message"] = MSG_ERROR_401_OLD_DEVICE;
        _res["data"] = {};
        return NextResponse.json(_res, { status: 401 });
      }

      const pack = await db.m_Pack.findUnique({
        where: {
          packId: params.packId,
        },
      });

      if (!pack) {
        _res["message"] = _res["message"] = "Pack not found!";
        return NextResponse.json(_res, { status: 201 });
      }

      if (user) {
        if (!user || user.status !== "ACTIVE") {
          _res["message"] = _res["message"] = MSG_ERROR_USER_NOT_FOUND;
          return NextResponse.json(_res, { status: 201 });
        }
      }

      if (guestUser) {
        if (!guestUser || guestUser.status !== "ACTIVE") {
          _res["message"] = _res["message"] = MSG_ERROR_USER_NOT_FOUND;
          return NextResponse.json(_res, { status: 201 });
        }
      }

      let weaponUpdated;
      let goldUpdated;

      if (user || guestUser) {
        if (pack?.type === "GOLD") {
          if (user) {
            goldUpdated = await db.playerData.update({
              where: {
                id: user.playerData[0].id,
              },
              data: {
                gold: { increment: pack.gold },
                purchase: true,
              },
              select: {
                gold: true,
              },
            });
          }

          if (guestUser) {
            goldUpdated = await db.playerData.update({
              where: {
                id: guestUser.playerData[0].id,
              },
              data: {
                gold: { increment: pack.gold },
                purchase: true,
              },
              select: {
                gold: true,
              },
            });
          }
        } else if (pack?.type === "SPECIAL") {
          if (user) {
            goldUpdated = await db.playerData.update({
              where: {
                id: user.playerData[0].id,
              },
              data: {
                gold: { increment: pack.gold },
                purchase: true,
                specialPack: true,
              },
              select: {
                gold: true,
              },
            });
          }

          if (guestUser) {
            goldUpdated = await db.playerData.update({
              where: {
                id: guestUser.playerData[0].id,
              },
              data: {
                gold: { increment: pack.gold },
                purchase: true,
                specialPack: true,
              },
              select: {
                gold: true,
              },
            });
          }
          // }
        } else if (pack.packId === "pack-w15") {
          if (user) {
            weaponUpdated = await db.playerWeapon.create({
              data: {
                userId: user.id,
                name: "w15",
              },
            });

            await db.playerData.update({
              where: {
                id: user.playerData[0].id,
              },
              data: {
                purchase: true,
              },
            });
          } else if (guestUser) {
            weaponUpdated = await db.playerWeapon.create({
              data: {
                guestUserId: guestUser.id,
                name: "w15",
              },
            });

            await db.playerData.update({
              where: {
                id: guestUser.playerData[0].id,
              },
              data: {
                purchase: true,
              },
            });
          }
        } else if (
          pack.packId === "pack-w20"
          //  && user.playerData[0].currentWorld === 2
        ) {
          if (user) {
            weaponUpdated = await db.playerWeapon.create({
              data: {
                userId: user.id,
                name: "w20",
              },
            });

            await db.playerData.update({
              where: {
                id: user.playerData[0].id,
              },
              data: {
                purchase: true,
              },
            });
          } else if (guestUser) {
            weaponUpdated = await db.playerWeapon.create({
              data: {
                guestUserId: guestUser.id,
                name: "w20",
              },
            });

            await db.playerData.update({
              where: {
                id: guestUser.playerData[0].id,
              },
              data: {
                purchase: true,
              },
            });
          }
        } else {
          _res["message"] = _res["message"] = "Invalid data!";
          return NextResponse.json(_res, { status: 201 });
        }

        if (user) {
          if (email && device !== "Web") {
            await db.purchaseTransactions.create({
              data: {
                ...params,
                packName: pack.packName,
                description:
                  pack?.type === "GOLD"
                    ? `Gold: ${toNumberFormat(pack.gold)}`
                    : pack?.type === "SPECIAL"
                      ? `Special: ${toNumberFormat(pack.gold)}`
                      : `Weapon: ${pack.packName.replace(" Pack", "")}`,
                price: 0.99,
                userId: user.id,
                name: user.name,
                // @ts-ignore
                email: user?.email ?? "",
              },
            });
          }
        }

        if (guestUser) {
          if (device !== "Web") {
            await db.purchaseTransactions.create({
              data: {
                ...params,
                packName: pack.packName,
                description:
                  pack?.type === "GOLD"
                    ? `Gold: ${toNumberFormat(pack.gold)}`
                    : pack?.type === "SPECIAL"
                      ? `Special: ${toNumberFormat(pack.gold)}`
                      : `Weapon: ${pack.packName.replace(" Pack", "")}`,
                price: 0.99,
                userId: guestUser.id,
                name: guestUser.name,
                // @ts-ignore
                email: user?.email ?? "",
              },
            });
          }
        }
      }

      let weaponObj = [];

      if (weaponUpdated) {
        weaponObj.push({
          id: weaponUpdated?.id,
          name: weaponUpdated?.name,
          level: weaponUpdated?.level,
          exp: weaponUpdated?.exp,
        });
      }

      _res["success"] = true;
      _res["message"] = "Transaction created.";
      _res["data"] = {
        weapon: weaponObj,
        gold: goldUpdated?.gold ?? 0,
      };

      return NextResponse.json(_res, { status: 201 });
    } else {
      _res["message"] = validation.message;

      return NextResponse.json(_res, { status: 201 });
    }
  } catch (error) {
    const _res = handleExaption(error);
    _res["data"] = [];
    return NextResponse.json(_res, { status: 201 });
  }
}
