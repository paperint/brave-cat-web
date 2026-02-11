import dayjs from "dayjs";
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
    let fieldsValidation;

    if (device === "Web") {
      fieldsValidation = [
        { name: "id", type: "string" },
        { name: "displayName", type: "string" },
        { name: "device", type: "string" },
        { name: "point", type: "number" },
      ];
    } else {
      fieldsValidation = [
        { name: "id", type: "string" },
        { name: "device", type: "string" },
        { name: "exp", type: "number" },
        { name: "gold", type: "number" },
        { name: "star", type: "number" },
        { name: "kill", type: "number" },
        { name: "worldId", type: "string" },
        { name: "stageId", type: "string" },
        { name: "star_01", type: "boolean" },
        { name: "star_02", type: "boolean" },
        { name: "star_03", type: "boolean" },
      ];
    }

    const validation = validateFields(params, fieldsValidation);

    if (validation.success) {
      let user;
      let userType;

      if (email) {
        userType = "GOOGLE";
        user = await db.user.findUnique({
          where: {
            email: email,
          },
          include: {
            playerData: {
              select: {
                id: true,
                purchase: true,
                currentWorld: true,
                currentStage: true,
                exp: true,
                gold: true,
                star: true,
                kill: true,
              },
            },
            playerWorld: {
              select: {
                id: true,
                name: true,
                stages: true,
              },
            },
          },
        });
      } else if (name) {
        userType = "GUEST";
        user = await db.guestUser.findUnique({
          where: {
            name: name,
          },
          include: {
            playerData: {
              select: {
                id: true,
                purchase: true,
                currentWorld: true,
                currentStage: true,
                exp: true,
                gold: true,
                star: true,
                kill: true,
              },
            },
            playerWorld: {
              select: {
                id: true,
                name: true,
                stages: true,
              },
            },
          },
        });
      }

      if (!user || user.status !== "ACTIVE") {
        _res["message"] = _res["message"] = MSG_ERROR_USER_NOT_FOUND;
        return NextResponse.json(_res, { status: 201 });
      }

      let trans;

      if (user) {
        const beforeTrans = await db.gameTransactions.findUnique({
          where: {
            id: params.id,
            userId: user.id,
          },
        });

        trans = await db.gameTransactions.update({
          where: {
            id: params.id,
            userId: user.id,
            device: params.device,
          },
          data: {
            status: "END",
            time: dayjs(new Date()).diff(
              dayjs(beforeTrans?.createdAt),
              "second",
            ),
          },
        });

        // dayjs().subtract(dayjs(beforeTrans?.createdAt)).days(),
      }

      if (device === "Web") {
        if (trans) {
          await db.leaderboard.create({
            data: {
              displayName: params?.displayName ?? "",
              point: params?.point,
              guestUserId: user.id,
            },
          });

          _res["success"] = true;
          _res["message"] = "Transaction updated.";

          return NextResponse.json(_res, { status: 201 });
        }

        return NextResponse.json(_res, { status: 201 });
      } else {
        // @ts-ignore
        if (user?.deviceId !== account.deviceId) {
          _res["success"] = false;
          _res["message"] = MSG_ERROR_401_OLD_DEVICE;
          _res["data"] = {};
          return NextResponse.json(_res, { status: 401 });
        }
      }

      if (params.star !== 1 || params.star !== 2 || params.star !== 3) {
        _res["success"] = true;
        _res["message"] = "Transaction updated.";
        _res["data"] = {};
      }

      // let star_01 = false;
      // let star_02 = false;
      // let star_03 = false;

      // switch (params.star) {
      //   case 1:
      //     star_01 = true;
      //     break;
      //   case 2:
      //     star_01 = true;
      //     star_02 = true;
      //     break;
      //   case 3:
      //     star_01 = true;
      //     star_02 = true;
      //     star_03 = true;
      //     break;

      //   default:
      //     break;
      // }

      const playerStage = await db.playerStage.findUnique({
        where: {
          id: params.stageId,
        },
      });

      if (params.star_01) {
        await db.playerStage.update({
          where: {
            id: params.stageId,
          },
          data: {
            star_01: params.star_01,
            star_02: params.star_02 ? params.star_02 : playerStage?.star_02,
            star_03: params.star_03 ? params.star_03 : playerStage?.star_03,
            passed:
              params.star_01 || params.star_02 || params.star_03 ? true : false,
          },
        });
      } else {
        const worldNameArr = playerStage?.name.split("-") || [];
        const worldName = `World-${worldNameArr[1]}`;
        _res["success"] = true;
        _res["message"] = "Transaction updated.";
        _res["data"] = {
          worldId: params?.worldId,
          stageId: params?.stageId,
          worldName: worldName,
          stageName: playerStage?.name,
        };

        return NextResponse.json(_res, { status: 201 });
      }

      // if (playerStage && !playerStage?.passed) {
      //   await db.playerStage.update({
      //     where: {
      //       id: params.stageId,
      //     },
      //     data: {
      //       star_01: star_01,
      //       star_02: star_02,
      //       star_03: star_03,
      //       passed: true,
      //     },
      //   });
      // } else if (playerStage && playerStage?.passed) {
      //   await db.playerStage.update({
      //     where: {
      //       id: params.stageId,
      //     },
      //     data: {
      //       star_01: true,
      //       star_02: star_02 === false ? playerStage.star_02 : star_02,
      //       star_03: star_03 === false ? playerStage.star_03 : star_03,
      //     },
      //   });
      // }

      const currentWorld = user.playerData[0].currentWorld;
      // const currentWorldData = user.playerWorld[user.playerWorld.length - 1];
      const currentWorldData = user.playerWorld.filter((world) => {
        return world.id === params.worldId;
      });

      // console.log("currentWorld: ", currentWorld);
      // console.log("currentWorldData: ", currentWorldData);
      // console.log("currentWorldData[0].stages: ", currentWorldData[0].stages);

      let nextWorldNo;
      let nextWorldData;
      let nextWorldId;
      let nextWorldName;
      let nextStageNo;
      let nextStageId;
      let nextStageName;

      const currenStage = user.playerData[0].currentStage;

      // console.log("currenStage: ", currenStage);

      if (playerStage && !playerStage?.passed) {
        if (user.playerData[0].currentStage === 10) {
          nextWorldNo = user.playerData[0].currentWorld + 1;
          nextStageNo = 1;
          if (userType === "GOOGLE") {
            nextWorldData = await db.playerWorld.create({
              data: {
                userId: user.id,
                name: `World-${nextWorldNo}`,
              },
            });
            nextWorldId = nextWorldData.id;
            nextWorldName = `World-${nextWorldNo}`;
          }

          if (userType === "GUEST") {
            nextWorldData = await db.playerWorld.create({
              data: {
                guestUserId: user.id,
                name: `World-${nextWorldNo}`,
              },
            });
            nextWorldId = nextWorldData.id;
            nextWorldName = `World-${nextWorldNo}`;
          }

          nextStageName = `Stage-${currentWorld + 1}-1`;
        } else {
          nextWorldNo = user.playerData[0].currentWorld;
          nextStageNo = user.playerData[0].currentStage + 1;

          nextWorldData = currentWorldData[0];
          nextWorldName = currentWorldData[0].name;
          nextStageName = `Stage-${currentWorld}-${currenStage + 1}`;
          nextWorldId = nextWorldData.id;
        }

        // if (nextWorldData) {
        //   await db.playerStage.create({
        //     data: {
        //       playerWorldId: nextWorldData.id,
        //       name: nextStageData,
        //     },
        //   });
        // }

        let nextStage;
        if (nextWorldData) {
          nextStage = await db.playerStage.create({
            data: {
              playerWorldId: nextWorldData.id,
              name: nextStageName,
            },
          });
          nextStageId = nextStage.id;
        }
      } else if (currentWorldData && playerStage) {
        nextWorldId = currentWorldData[0].id;
        nextWorldName = currentWorldData[0].name;
        nextStageId = playerStage.id;
        nextStageName = playerStage.name;
      }

      // console.log("currentWorld: ", currentWorld);
      // console.log("currentWorldData: ", currentWorldData);
      // console.log("currentWorldData[0].stages: ", currentWorldData[0].stages);

      // let newStar = 0;
      // newStar = params.star;

      // if (playerStage && playerStage?.passed) {
      //   let oldStar = 0;

      //   if (playerStage.star_01) {
      //     oldStar = 1;
      //   }

      //   if (playerStage.star_02) {
      //     oldStar = 2;
      //   }

      //   if (playerStage.star_03) {
      //     oldStar = 3;
      //   }

      //   if (oldStar <= params.star) {
      //     newStar = params.star - oldStar;
      //   }
      // }

      await db.playerData.update({
        where: {
          id: user.playerData[0].id,
        },
        data: {
          exp: { increment: params.exp },
          gold: { increment: params.gold },
          star: { increment: params.star },
          kill: { increment: params.kill },
          currentWorld: nextWorldNo,
          currentStage: nextStageNo,
        },
      });

      if (params.weapons && params.weapons.length > 0) {
        params.weapons.map(async (weapon: { id: string; exp: number }) => {
          return await db.playerWeapon.update({
            where: {
              id: weapon.id,
            },
            data: {
              exp: { increment: weapon.exp },
            },
          });
        });
      }

      _res["success"] = true;
      _res["message"] = "Transaction updated.";
      _res["data"] = {
        worldId: nextWorldId,
        stageId: nextStageId,
        worldName: nextWorldName,
        stageName: nextStageName,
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
