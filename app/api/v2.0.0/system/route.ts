import { NextResponse } from 'next/server';

import { generateResponse, handleExaption } from '@/lib/api-utils';
import { db } from '@/lib/db';

export async function POST() {
  try {
    let _res = generateResponse();

    const config = await db.systemConfig.findUnique({
      where: {
        name: 'Brave Cat',
      },
      select: {
        name: true,
        version: true,
        running: true,
      },
    });

    _res['success'] = true;
    _res['message'] = 'Success';
    _res['data'] = config ?? {};

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
