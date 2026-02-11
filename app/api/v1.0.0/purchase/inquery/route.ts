import { NextRequest, NextResponse } from 'next/server';

import { MSG_ERROR_401, MSG_ERROR_500 } from '@/constant/message';
import { generateResponse, handleExaption } from '@/lib/api-utils';
import { db } from '@/lib/db';
import { verifyAdmin } from '@/lib/token-verification';

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponse();
    _res['data'] = [];

    const admin = await verifyAdmin(req);

    if (!admin) {
      _res['message'] = MSG_ERROR_401;
      return NextResponse.json(_res, { status: 401 });
    }

    const res = await db.m_Pack.findMany({
      select: {
        packName: true,
        packId: true,
      },
    });

    if (!res) {
      _res['message'] = MSG_ERROR_500;
      return NextResponse.json(_res, { status: 201 });
    }

    const result = res.map((item) => {
      return { value: item.packId, label: item.packName };
    });

    _res['success'] = true;
    _res['message'] = 'Success';
    _res['data'] = result;

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);
    _res['data'] = [];
    return NextResponse.json(_res, { status: 201 });
  }
}
