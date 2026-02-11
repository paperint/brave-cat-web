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
      { name: 'page', type: 'number' },
      { name: 'perPage', type: 'number' },
    ];
    const validation = validateFields(params, fieldsValidation);

    if (!validation.success) {
      _res['message'] = validation.message;
      return NextResponse.json(_res, { status: 201 });
    }

    const { email, packId, page, perPage } = params;

    const query: any = {
      where: {
        email: {
          contains: email,
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      skip: (page - 1) * perPage,
      take: perPage,
    };

    if (packId.length > 0) {
      query.where.packId = packId;
    }

    const res = await db.purchaseTransactions.findMany(query);
    const count = await db.purchaseTransactions.count({ where: query.where });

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
