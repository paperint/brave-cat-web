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
      { name: 'status', type: 'string' },
      { name: 'page', type: 'number' },
      { name: 'perPage', type: 'number' },
    ];
    const validation = validateFields(params, fieldsValidation);

    if (validation.success) {
      let query: any = {
        where: {
          name: {
            contains: params.name,
          },
          email: {
            contains: params.email,
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
        skip: (params.page - 1) * params.perPage,
        take: params.perPage,
      };

      if (params.status === 'ACTIVE') {
        query.where.status = params.status;
      } else if (params.status === 'INACTIVE') {
        query.where.status = params.status;
      }

      let countQuery: any = {
        where: {
          name: {
            contains: params.name,
          },
          email: {
            contains: params.email,
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      };

      if (params.status === 'ACTIVE') {
        query.where.status = params.status;
      } else if (params.status === 'INACTIVE') {
        query.where.status = params.status;
      }

      const res = await db.user.findMany(query);
      const count = await db.user.count(countQuery);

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
    _res['data'] = [];
    return NextResponse.json(_res, { status: 201 });
  }
}
