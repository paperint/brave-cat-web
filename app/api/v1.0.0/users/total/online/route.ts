import { NextRequest, NextResponse } from 'next/server';

import { MSG_ERROR_401 } from '@/constant/message';
import { generateResponseWithPagination, handleExaption } from '@/lib/api-utils';
import { db } from '@/lib/db';
import { verifyAdmin } from '@/lib/token-verification';

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponseWithPagination();
    _res['data'] = [];

    const admin = await verifyAdmin(req);

    if (!admin) {
      _res['message'] = MSG_ERROR_401;
      return NextResponse.json(_res, { status: 401 });
    }

    const online = await db.gameTransactions.count({
      where: {
        status: 'PLAYING',
      },
    });

    _res['success'] = true;
    _res['message'] = 'Success';
    _res['data'] = {
      online,
    };

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);
    _res['data'] = [];
    return NextResponse.json(_res, { status: 201 });
  }
}
