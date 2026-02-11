import { NextRequest, NextResponse } from 'next/server';

import { MSG_ERROR_401 } from '@/constant/message';
import { generateResponse, handleExaption } from '@/lib/api-utils';
import { db } from '@/lib/db';
import { verifyAdmin, verifyToken } from '@/lib/token-verification';

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponse();
    _res['success'] = false;
    _res['data'] = [];

    const admin = await verifyAdmin(req);

    if (!admin) {
      _res['message'] = MSG_ERROR_401;
      return NextResponse.json(_res, { status: 401 });
    }

    const account = await verifyToken(req);
    if (!account) {
      _res['message'] = MSG_ERROR_401;

      return NextResponse.json(_res, { status: 401 });
    }

    const res = await db.conditionReward.findMany();
    if (res) {
      _res['success'] = true;
      _res['message'] = 'Success';
      _res['data'] = [...res];

      return NextResponse.json(_res, { status: 201 });
    } else {
      _res['message'] = 'Ads not found';

      return NextResponse.json(_res, { status: 201 });
    }
  } catch (error) {
    const _res = handleExaption(error);
    _res['data'] = [];

    return NextResponse.json(_res, { status: 201 });
  }
}
