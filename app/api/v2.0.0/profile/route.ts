'use server';

import { NextRequest, NextResponse } from 'next/server';

import { MSG_ERROR_401 } from '@/constant/message';
import { generateResponse } from '@/lib/api-utils';
import { verifyToken } from '@/lib/token-verification';

export async function POST(req: NextRequest) {
  let _res = generateResponse();

  const account = await verifyToken(req);
  if (!account) {
    _res['message'] = MSG_ERROR_401;

    return NextResponse.json(_res, { status: 401 });
  }

  _res['success'] = true;
  _res['message'] = 'Success';
  _res['data'] = account;

  return NextResponse.json(_res, { status: 201 });
}
