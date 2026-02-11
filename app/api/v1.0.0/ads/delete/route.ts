import { NextRequest, NextResponse } from 'next/server';

import { MSG_ERROR_401 } from '@/constant/message';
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

    const params = await req.json();
    const fieldsValidation = [{ name: 'id', type: 'string' }];
    const validation = validateFields(params, fieldsValidation);

    if (validation.success) {
      const res = await db.ads.delete({
        where: {
          id: params.id,
        },
      });
      if (res) {
        _res['success'] = true;
        _res['message'] = 'Ads has been delete.';
        _res['data'] = res;

        return NextResponse.json(_res, { status: 201 });
      } else {
        _res['message'] = 'Ads not found';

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
