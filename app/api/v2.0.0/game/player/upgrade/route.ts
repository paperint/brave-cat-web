import { NextRequest, NextResponse } from 'next/server';

import {
  MSG_ERROR_401,
  MSG_ERROR_401_OLD_DEVICE,
  MSG_ERROR_DATA_INCORRECT,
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

    let params = await req.json();

    if (params?.level > 10) {
      _res['message'] = _res['message'] = MSG_ERROR_DATA_INCORRECT;
      return NextResponse.json(_res, { status: 201 });
    }

    if (typeof params === 'string') {
      params = JSON.parse(params);
    }

    const fieldsValidation = [{ name: 'level', type: 'number' }];
    const validation = validateFields(params, fieldsValidation);

    if (validation.success) {
      const { email, name } = account;

      let user;
      let userType = '';

      if (email) {
        userType = 'GOOGLE';
        user = await db.user.findUnique({
          where: {
            email: email,
          },
          include: {
            playerData: {
              select: {
                id: true,
                level: true,
                exp: true,
                gold: true,
              },
            },
          },
        });
      } else if (name) {
        userType = 'GUEST';
        user = await db.guestUser.findUnique({
          where: {
            name: name,
          },
          include: {
            playerData: {
              select: {
                id: true,
                level: true,
                exp: true,
                gold: true,
              },
            },
          },
        });
      }

      // @ts-ignore
      if (user?.deviceId !== account.deviceId) {
        _res['success'] = false;
        _res['message'] = MSG_ERROR_401_OLD_DEVICE;
        _res['data'] = {};
        return NextResponse.json(_res, { status: 401 });
      }

      if (!user || user.status !== 'ACTIVE') {
        _res['message'] = _res['message'] = MSG_ERROR_USER_NOT_FOUND;
        return NextResponse.json(_res, { status: 201 });
      }

      const oldPlayerData = await db.playerData.findUnique({
        where: {
          id: user.playerData[0].id,
        },
      });

      const levelInt = parseInt(params.level);

      let mPlayerExp = await db.m_PlayerExpertise.findMany({
        where: {
          level: {
            gt: oldPlayerData?.level,
            lte: params?.level,
          },
        },
      });

      let expUse = 0;
      let goldUse = 0;

      mPlayerExp.map((level) => {
        expUse += level.exp;
        goldUse += level.gold;
        return level;
      });

      if (!oldPlayerData) {
        _res['message'] = MSG_ERROR_USER_NOT_FOUND;

        return NextResponse.json(_res, { status: 401 });
      } else if (oldPlayerData?.exp < expUse || oldPlayerData.gold < goldUse) {
        _res['message'] = MSG_ERROR_DATA_INCORRECT;
        return NextResponse.json(_res, { status: 201 });
      }

      // let mPlayerExp = await db.m_PlayerExpertise.findUnique({
      //   where: {
      //     level: user.playerData[0].level + 1,
      //   },
      // });

      // if (user && mPlayerExp) {
      //   if (user.playerData[0].gold < mPlayerExp.gold) {
      //     _res['message'] = _res['message'] = 'Gold less than specified!';
      //     return NextResponse.json(_res, { status: 201 });
      //   }

      //   if (user.playerData[0].exp < mPlayerExp.exp) {
      //     _res['message'] = _res['message'] = 'Expertise less than specified!';
      //     return NextResponse.json(_res, { status: 201 });
      //   }

      let playerData = await db.playerData.update({
        where: {
          id: user.playerData[0].id,
        },
        data: {
          level: params.level,
          gold: { decrement: goldUse },
          exp: { decrement: expUse },
        },
        select: {
          level: true,
          exp: true,
          gold: true,
          star: true,
          kill: true,
        },
      });

      _res['success'] = true;
      _res['message'] = 'Success';
      _res['data'] = playerData;
    } else {
      _res['success'] = false;
      _res['message'] = validation.message;

      return NextResponse.json(_res, { status: 201 });
    }

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);
    _res['data'] = [];
    return NextResponse.json(_res, { status: 201 });
  }
}
