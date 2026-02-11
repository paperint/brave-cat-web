import { NextRequest, NextResponse } from 'next/server';

import { MSG_ERROR_401 } from '@/constant/message';
import { generateResponseWithPagination, handleExaption, validateFields } from '@/lib/api-utils';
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

    const params = await req.json();

    const fieldsValidation = [
      { name: 'uuid', type: 'string' },
      { name: 'status', type: 'string' },
    ];
    const validation = validateFields(params, fieldsValidation);

    if (!validation.success) {
      _res['message'] = validation.message;
      return NextResponse.json(_res, { status: 201 });
    }

    const res = await db.guestUser.update({
      where: { uuid: params.uuid },
      data: { status: params.status },
    });

    if (res) {
      _res['success'] = true;
      _res['message'] = 'Success';
      return NextResponse.json(_res, { status: 201 });
    }

    _res['message'] = 'Update not success';
    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);
    _res['data'] = [];
    return NextResponse.json(_res, { status: 201 });
  }
}
