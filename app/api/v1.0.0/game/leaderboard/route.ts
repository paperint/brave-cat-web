import { NextRequest, NextResponse } from 'next/server';

import { generateResponse, handleExaption } from '@/lib/api-utils';
import { db } from '@/lib/db';
import { endOfWeek, startOfWeek } from 'date-fns';

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponse();

    // const account = await verifyToken(req);
    // if (!account) {
    //   _res['message'] = MSG_ERROR_401;

    //   return NextResponse.json(_res, { status: 401 });
    // }

    // const { name } = account;

    let leaderboard;

    const start = startOfWeek(new Date(new Date()), { weekStartsOn: 1 });
    const end = endOfWeek(new Date(new Date()), { weekStartsOn: 1 });

    leaderboard = await db.leaderboard.findMany({
      take: 10,
      where: {
        createdAt: {
          gte: start,
          lte: end,
        },
      },
      orderBy: {
        point: 'desc',
      },
    });

    _res['success'] = true;
    _res['message'] = 'Success';
    _res['data'] = leaderboard;

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);
    _res['data'] = [];
    return NextResponse.json(_res, { status: 201 });
  }
}
