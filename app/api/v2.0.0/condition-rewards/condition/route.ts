import dayjs from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';
import { NextRequest, NextResponse } from 'next/server';

import { generateResponse, handleExaption } from '@/lib/api-utils';
import { db } from '@/lib/db';

dayjs.extend(isBetween);

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponse();
    _res['success'] = false;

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

    _res['success'] = true;
    _res['message'] = 'Success';
    _res['data'] = {
      point: point,
    };

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
