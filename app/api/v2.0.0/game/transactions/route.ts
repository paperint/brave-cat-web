import { NextRequest, NextResponse } from 'next/server';

import { generateResponseWithPagination, handleExaption, validateFields } from '@/lib/api-utils';
import { db } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponseWithPagination();
    _res['data'] = [];

    // const admin = await verifyAdmin(req);

    // if (!admin) {
    //   _res['message'] = MSG_ERROR_401;
    //   return NextResponse.json(_res, { status: 401 });
    // }

    const params = await req.json();

    const fieldsValidation = [
      { name: 'status', type: 'string' },
      { name: 'page', type: 'number' },
      { name: 'perPage', type: 'number' },
    ];
    const validation = validateFields(params, fieldsValidation);

    if (!validation.success) {
      _res['message'] = validation.message;
      return NextResponse.json(_res, { status: 201 });
    }

    const { status, page, perPage } = params;

    const query: any = {
      where: {
        ...(status === 'PLAYING'
          ? {
              expiredAt: {
                gte: new Date(),
              },
            }
          : status === 'END'
          ? {
              expiredAt: {
                lte: new Date(),
              },
              usedById: { isSet: false },
            }
          : {}),
      },
      orderBy: {
        createdAt: 'desc',
      },
      skip: (page - 1) * perPage,
      take: perPage,
    };

    const res = await db.gameTransactions.findMany(query);
    const count = await db.gameTransactions.count({ where: query.where });

    _res['success'] = true;
    _res['message'] = 'Success';
    _res['data'] = [...res];
    _res['pagination']['page'] = page;
    _res['pagination']['perPage'] = perPage;
    _res['pagination']['total'] = count;
    _res['pagination']['totalPages'] = Math.ceil(count / perPage);

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);
    _res['data'] = [];
    return NextResponse.json(_res, { status: 201 });
  }
}
