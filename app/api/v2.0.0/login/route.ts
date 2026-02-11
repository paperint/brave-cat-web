import bcrypt from 'bcrypt';
import { NextResponse } from 'next/server';

import { generateResponse, handleExaption, validateFields } from '@/lib/api-utils';
import { db } from '@/lib/db';

export async function POST(req: Request) {
  try {
    let _res = generateResponse();

    const params = await req.json();
    const fieldsValidation = [
      { name: 'email', type: 'string' },
      { name: 'password', type: 'string', minLength: 8 },
    ];
    const validation = validateFields(params, fieldsValidation);

    if (validation.success) {
      const admin = await db.adminUser.findUnique({
        where: {
          email: params.email,
        },
      });

      if (admin && (await bcrypt.compare(params.password, admin.password))) {
        _res['success'] = true;
        _res['message'] = 'Success';

        return NextResponse.json(_res, { status: 201 });
      } else {
        _res['message'] = 'Email or Password is incorrect.';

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
