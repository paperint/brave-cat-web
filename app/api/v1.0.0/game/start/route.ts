import { NextRequest, NextResponse } from 'next/server';

import {
  MSG_ERROR_401,
  MSG_ERROR_401_OLD_DEVICE,
  MSG_ERROR_USER_NOT_FOUND,
} from '@/constant/message';
import { generateResponse, handleExaption, validateFields } from '@/lib/api-utils';
import { db } from '@/lib/db';
import { verifyToken } from '@/lib/token-verification';

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponse();

    const account = await verifyToken(req);
    if (!account) {
      _res['message'] = MSG_ERROR_401;

      return NextResponse.json(_res, { status: 401 });
    }

    const { email, name } = account;

    let params = await req.json();

    if (typeof params === 'string') {
      params = JSON.parse(params);
    }

    const { worldId, stageId, device } = params;

    let fieldsValidation;

    if (device === 'Web') {
      fieldsValidation = [{ name: 'device', type: 'string' }];
    } else {
      fieldsValidation = [
        { name: 'worldId', type: 'string' },
        { name: 'stageId', type: 'string' },
        { name: 'device', type: 'string' },
      ];
    }

    const validation = validateFields(params, fieldsValidation);

    if (validation.success) {
      let user;

      if (email) {
        user = await db.user.findUnique({
          where: {
            email: email,
          },
          include: {
            playerData: {
              select: {
                id: true,
                currentWorld: true,
                currentStage: true,
              },
            },
            playerWorld: {
              select: {
                id: true,
                stages: true,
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
                id: true,
                currentWorld: true,
                currentStage: true,
              },
            },
            playerWorld: {
              select: {
                id: true,
                stages: true,
              },
            },
          },
        });
      }

      if (!user || user.status !== 'ACTIVE') {
        _res['message'] = _res['message'] = MSG_ERROR_USER_NOT_FOUND;
        return NextResponse.json(_res, { status: 201 });
      }

      let trans;

      if (device === 'Web') {
        trans = await db.gameTransactions.create({
          data: {
            userId: user.id,
            device: device,
          },
        });

        if (trans) {
          _res['success'] = true;
          _res['message'] = 'Success';
          _res['data'] = { id: trans.id };
        }
        return NextResponse.json(_res, { status: 201 });
      } else {
        // @ts-ignore
        if (user?.deviceId !== account.deviceId) {
          _res['success'] = false;
          _res['message'] = MSG_ERROR_401_OLD_DEVICE;
          _res['data'] = {};
          return NextResponse.json(_res, { status: 401 });
        }

        trans = await db.gameTransactions.create({
          data: {
            userId: user.id,
            device: device,
            playerWorldId: worldId,
          },
        });
      }

      const stage = await db.playerStage.findUnique({
        where: {
          id: stageId,
        },
      });

      // stageId
      // if()

      if (stage) {
        _res['success'] = true;
        _res['message'] = 'Success';
        _res['data'] = {
          id: trans.id,
          worldId: worldId,
          stageId: stageId,
        };
        return NextResponse.json(_res, { status: 201 });
      } else {
        const currenWorld = user.playerWorld[user.playerWorld.length - 1];
        const currentStageId = currenWorld.stages[currenWorld.stages.length - 1];
        if (trans) {
          _res['success'] = true;
          _res['message'] = 'Success';
          _res['data'] = {
            id: trans.id,
            worldId: currenWorld.id,
            stageId: currentStageId.id,
          };
          return NextResponse.json(_res, { status: 201 });
        }
      }

      return NextResponse.json(_res, { status: 201 });
    } else {
      _res['message'] = validation.message;

      return NextResponse.json(_res, { status: 201 });
    }
  } catch (error) {
    const _res = handleExaption(error);
    _res['data'] = [];
    return NextResponse.json(_res, { status: 201 });
  }
}
