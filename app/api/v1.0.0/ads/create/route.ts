import { NextRequest, NextResponse } from 'next/server';

import { MSG_ERROR_401, MSG_ERROR_500 } from '@/constant/message';
import { generateResponse, handleExaption, validateFields } from '@/lib/api-utils';
import { db } from '@/lib/db';
import { verifyAdmin } from '@/lib/token-verification';

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponse();
    _res['success'] = false;

    const admin = await verifyAdmin(req);

    if (!admin) {
      _res['message'] = MSG_ERROR_401;
      return NextResponse.json(_res, { status: 401 });
    }

    const params = await req.json();

    const fieldsValidation = [
      { name: 'url', type: 'string' },
      { name: 'name', type: 'string' },
      { name: 'description', type: 'string' },
      { name: 'time', type: 'number' },
      { name: 'startAt', type: 'string' },
      { name: 'expiredAt', type: 'string' },
      { name: 'owner', type: 'string' },
    ];
    const validation = validateFields(params, fieldsValidation);

    if (validation.success) {
      const res = await db.ads.create({
        data: params,
      });

      if (res) {
        _res['success'] = true;
        _res['message'] = 'Ads created';
        return NextResponse.json(_res, { status: 201 });
      } else {
        _res['message'] = MSG_ERROR_500;
        return NextResponse.json(_res, { status: 201 });
      }
    } else {
      _res['message'] = validation.message;

      return NextResponse.json(_res, { status: 201 });
    }
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
