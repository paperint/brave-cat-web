import { NextRequest, NextResponse } from 'next/server';

import { MSG_ERROR_401 } from '@/constant/message';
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
      { name: 'default', type: 'object' },
      { name: 'custom', type: 'object' },
    ];
    const validation = validateFields(params, fieldsValidation);

    if (validation.success) {
      const defaultRes = await db.conditionReward.update({
        where: {
          name: 'default',
        },
        data: {
          point: params?.default.minPoint,
        },
      });
      const customRes = await db.conditionReward.update({
        where: {
          name: 'custom',
        },
        data: {
          point: params?.custom.minPoint,
          startAt: params?.custom.startAt,
          expiredAt: params?.custom.expiredAt,
        },
      });

      if (defaultRes && customRes) {
        _res['success'] = true;
        _res['message'] = 'Configuration has been updated.';

        return NextResponse.json(_res, { status: 201 });
      } else {
        _res['message'] = 'Configuration cannot not update.';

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
