import { NextRequest, NextResponse } from 'next/server';

import { MSG_ERROR_401 } from '@/constant/message';
import { generateResponse, handleExaption } from '@/lib/api-utils';
import { db } from '@/lib/db';
import { verifyAdmin } from '@/lib/token-verification';
import dayjs from 'dayjs';

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponse();

    const admin = await verifyAdmin(req);

    if (!admin) {
      _res['message'] = MSG_ERROR_401;
      return NextResponse.json(_res, { status: 401 });
    }

    const trans = await db.gameTransactions.updateMany({
      where: {
        status: 'PLAYING',
        updatedAt: {
          lte: dayjs().subtract(1, 'day').toISOString(),
        },
      },
      data: {
        status: 'END',
        time: 0,
      },
    });

    if (trans) {
      _res['success'] = true;
      _res['message'] = 'Success';
    }
    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);
    _res['data'] = [];
    return NextResponse.json(_res, { status: 201 });
  }
}
