import { NextRequest, NextResponse } from 'next/server';

import { MSG_ERROR_401 } from '@/constant/message';
import { generateResponse, handleExaption, validateFields } from '@/lib/api-utils';
import { db } from '@/lib/db';
import { verifyAdmin, verifyToken } from '@/lib/token-verification';

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponse();
    _res['success'] = false;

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

    const params = await req.json();

    const fieldsValidation = [{ name: 'code', type: 'string' }];
    const validation = validateFields(params, fieldsValidation);

    if (validation.success) {
      const res = await db.codeReward.update({
        where: {
          code: params.code,
        },
        data: {
          expiredAt: new Date(),
        },
      });
      if (res) {
        _res['success'] = true;
        _res['message'] = 'Code expired.';

        return NextResponse.json(_res, { status: 201 });
      } else {
        _res['message'] = 'Code cannot not update.';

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
