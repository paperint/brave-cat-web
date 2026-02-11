import { NextRequest, NextResponse } from 'next/server';

import { MSG_ERROR_401, MSG_ERROR_500 } from '@/constant/message';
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

    const fieldsValidation = [{ name: 'userId', type: 'string' }];
    const validation = validateFields(params, fieldsValidation);

    if (validation.success) {
      const user = await db.user.findUnique({
        where: {
          id: params.userId,
        },
        include: {
          codeRewards: {
            select: {
              code: true,
              rewards: {
                select: {
                  name: true,
                  description: true,
                  amount: true,
                },
              },
            },
          },
        },
      });

      if (user && user.status === 'ACTIVE') {
        _res['success'] = true;
        _res['message'] = 'Success';
        _res['data'] = user.codeRewards ?? [];

        return NextResponse.json(_res, { status: 201 });
      } else {
        _res['message'] = MSG_ERROR_500;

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
