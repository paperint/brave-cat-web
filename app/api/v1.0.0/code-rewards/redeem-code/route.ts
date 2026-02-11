import dayjs from 'dayjs';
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

    let params = await req.json();

    if (typeof params === 'string') {
      params = JSON.parse(params);
    }

    const fieldsValidation = [
      { name: 'email', type: 'string' },
      { name: 'code', type: 'string' },
      { name: 'device', type: 'string' },
    ];
    const validation = validateFields(params, fieldsValidation);

    if (!validation.success) {
      _res['message'] = validation.message;
      return NextResponse.json(_res, { status: 201 });
    }

    const todayStart = dayjs().startOf('day').toDate();
    const todayEnd = dayjs().endOf('day').toDate();
    const user = await db.user.findUnique({
      where: {
        email: params?.email,
      },
      include: {
        playerData: {
          select: {
            id: true,
          },
        },
      },
    });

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

    const userRedeemed = await db.codeReward.findFirst({
      where: {
        usedById: user.id,
        createdAt: {
          gte: todayStart,
          lt: todayEnd,
        },
      },
    });

    if (userRedeemed) {
      _res['message'] = 'You have already redeemed.';
      return NextResponse.json(_res, { status: 201 });
    }

    const codeExpired = await db.codeReward.findUnique({
      where: {
        code: params.code,
      },
    });

    if (!codeExpired) {
      _res['message'] = 'Code not found';

      return NextResponse.json(_res, { status: 201 });
    }

    if (!dayjs().isBefore(dayjs(codeExpired?.expiredAt))) {
      _res['message'] = 'Code has been expired';

      return NextResponse.json(_res, { status: 201 });
    }

    if (codeExpired.usedById !== null) {
      _res['message'] = 'Code has been used.';

      return NextResponse.json(_res, { status: 201 });
    }

    const redeemCode = await db.codeReward.update({
      where: {
        code: params.code,
      },
      data: {
        usedBy: {
          connect: {
            id: user.id,
          },
        },
        usedAt: new Date(),
        email: user.email,
        device: params.device,
      },
      include: {
        rewards: true,
      },
    });

    const playerData = await db.playerData.update({
      where: {
        id: user.playerData[0].id,
      },
      data: {
        gold: redeemCode.rewards[0].amount,
      },
    });

    if (!redeemCode) {
      _res['message'] = 'Code has been used.';

      return NextResponse.json(_res, { status: 201 });
    }

    if (!playerData) {
      _res['message'] = MSG_ERROR_USER_NOT_FOUND;

      return NextResponse.json(_res, { status: 201 });
    }

    _res['success'] = true;
    _res['message'] = 'Success';

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
