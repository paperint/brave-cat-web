import dayjs from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';
import { NextRequest, NextResponse } from 'next/server';

import { generateResponse, handleExaption, validateFields } from '@/lib/api-utils';
import { db } from '@/lib/db';
import { generateShortObjectId } from '@/lib/utils';

dayjs.extend(isBetween);

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponse();

    // const account = await verifyToken(req);

    // console.log('account: ', account);

    // if (!account) {
    //   _res['message'] = MSG_ERROR_401;

    //   return NextResponse.json(_res, { status: 401 });
    // }

    let params = await req.json();
    params['point'] = parseInt(params?.point);

    const fieldsValidation = [
      { name: 'username', type: 'string' },
      { name: 'point', type: 'number' },
    ];
    const validation = validateFields(params, fieldsValidation);

    if (!validation.success) {
      _res['message'] = validation.message;
      return NextResponse.json(_res, { status: 201 });
    }

    const guest = await db.guestUser.findUnique({
      where: {
        name: params.username,
      },
    });

    if (!guest) {
      _res['message'] = 'Forbidden!';
      return NextResponse.json(_res, { status: 403 });
    }

    const conditionRewards = await db.conditionReward.findMany();
    const defaultCondition = conditionRewards.filter((cond) => cond.name === 'default');
    const customCondition = conditionRewards.filter((cond) => cond.name === 'custom');

    let point;
    if (
      dayjs(new Date()).isBetween(customCondition[0].startAt, customCondition[0].expiredAt, 'day')
    ) {
      point = customCondition[0].point;
    } else {
      point = defaultCondition[0].point;
    }

    if (params.point < point) {
      _res['message'] = 'Point lower than specified';

      return NextResponse.json(_res, { status: 201 });
    }

    const todayStart = dayjs().startOf('day').toDate();
    const todayEnd = dayjs().endOf('day').toDate();
    const checkGuestExistsOnDay = await db.codeReward.findFirst({
      where: {
        createdById: guest.id,
        createdAt: {
          gte: todayStart,
          lt: todayEnd,
        },
      },
    });

    if (!checkGuestExistsOnDay) {
      const code = await db.codeReward.create({
        data: {
          code: generateShortObjectId(),
          expiredAt: dayjs().add(1, 'day').toDate(),
          createdById: guest?.id,
        },
      });

      const reward = await db.reward.create({
        data: {
          codeRewardId: code.id,
          name: 'gold',
          description: 'Currency in game',
          amount: 100,
          // expiredAt: dayjs().add(1, 'day').toDate(),
          // createdById: guest?.id,
        },
      });

      _res['success'] = true;
      _res['message'] = 'Code created';
      _res['data'] = { code: code.code };
      return NextResponse.json(_res, { status: 201 });
    }

    _res['success'] = true;
    _res['message'] = 'Code created';
    _res['data'] = { code: checkGuestExistsOnDay.code };
    return NextResponse.json(_res, { status: 201 });
  } catch (error: any) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
