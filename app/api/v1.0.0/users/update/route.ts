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
    const { id } = params;
    delete params['id'];

    const fieldsValidation = [
      { name: 'name', type: 'string' },
      { name: 'description', type: 'string' },
      { name: 'startAt', type: 'string' },
      { name: 'expiredAt', type: 'string' },
      { name: 'point', type: 'number' },
    ];
    const validation = validateFields(params, fieldsValidation);

    if (validation.success) {
      const res = await db.conditionReward.update({
        where: {
          id: id,
        },
        data: params,
      });

      if (res) {
        _res['success'] = true;
        _res['message'] = 'Condition has been updated.';
        _res['data'] = res;

        return NextResponse.json(_res, { status: 201 });
      } else {
        _res['message'] = 'Condition cannot not update.';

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
