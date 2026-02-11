import { NextRequest, NextResponse } from 'next/server';

import { MSG_ERROR_401 } from '@/constant/message';
import { generateResponse, handleExaption, validateFields } from '@/lib/api-utils';
import { db } from '@/lib/db';
import { verifyToken } from '@/lib/token-verification';
import dayjs from 'dayjs';

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponse();

    const account = await verifyToken(req);
    if (!account) {
      _res['message'] = MSG_ERROR_401;

      return NextResponse.json(_res, { status: 401 });
    }

    let params = await req.json();

    if (typeof params === 'string') {
      params = JSON.parse(params);
    }

    let fieldsValidation;

    fieldsValidation = [
      { name: 'id', type: 'string' },
      { name: 'status', type: 'string' },
      { name: 'device', type: 'string' },
    ];

    const validation = validateFields(params, fieldsValidation);

    if (validation.success) {
      // if (!verifyDevice(req, account)) {
      //   _res['success'] = false;
      //   _res['message'] = MSG_ERROR_401_OLD_DEVICE;
      //   _res['data'] = {};
      //   return NextResponse.json(_res, { status: 401 });
      // }

      const adsTransactions = await db.adsTransactions.findUnique({
        where: {
          id: params.id,
        },
      });

      await db.adsTransactions.update({
        where: {
          id: params.id,
        },
        data: {
          end: params.status === 'END' ? true : false,
          skip: params.status === 'SKIP' ? true : false,
          time: dayjs(new Date()).diff(dayjs(adsTransactions?.createdAt), 'second'),
        },
      });

      if (adsTransactions) {
        _res['success'] = true;
        _res['message'] = 'Transaction updated.';
      } else {
        _res['message'] = 'Can not update transaction.';
      }

      return NextResponse.json(_res, { status: 201 });
    } else {
      _res['message'] = validation.message;

      return NextResponse.json(_res, { status: 201 });
    }
  } catch (error) {
    const _res = handleExaption(error);
    _res['data'] = [];
    return NextResponse.json(_res, { status: 201 });
  }
}
