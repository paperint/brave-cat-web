import { NextRequest, NextResponse } from 'next/server';

import { generateResponseWithPagination, handleExaption, validateFields } from '@/lib/api-utils';

import { db } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponseWithPagination();
    _res['data'] = [];

    // const account = await verifyToken(req);

    // if (!account) {
    //   _res['message'] = MSG_ERROR_401;

    //   return NextResponse.json(_res, { status: 401 });
    // }

    const params = await req.json();

    const fieldsValidation = [
      // { name: 'ads', type: 'string' },
      // { name: 'status', type: 'string' },
      { name: 'page', type: 'number' },
      { name: 'perPage', type: 'number' },
    ];
    const validation = validateFields(params, fieldsValidation);

    if (validation.success) {
      let query: any = {
        where: {
          name: {
            contains: params.ads,
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
        skip: (params.page - 1) * params.perPage,
        take: params.perPage,
      };

      if (params.status === 'ACTIVE') {
        query.where.expiredAt = { gte: new Date() };
      } else if (params.status === 'EXPIRED') {
        query.where.expiredAt = { lt: new Date() };
      }

      const res = await db.ads.findMany(query);
      const count = await db.ads.count({ where: query.where });

      if (res) {
        _res['success'] = true;
        _res['message'] = 'Success';
        _res['data'] = res;
        _res['pagination']['page'] = params.page;
        _res['pagination']['perPage'] = params.perPage;
        _res['pagination']['total'] = count;
        _res['pagination']['totalPages'] = Math.ceil(count / params.perPage);

        return NextResponse.json(_res, { status: 201 });
      } else {
        _res['message'] = 'Ads not found';
        return NextResponse.json(_res, { status: 201 });
      }
    }

    _res['message'] = validation.message;
    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
