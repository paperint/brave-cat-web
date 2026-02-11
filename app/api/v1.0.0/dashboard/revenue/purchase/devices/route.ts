import { MSG_ERROR_401 } from '@/constant/message';
import { generateResponse, handleExaption } from '@/lib/api-utils';
import { db } from '@/lib/db';
import { verifyAdmin } from '@/lib/token-verification';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponse();
    _res['success'] = false;

    const admin = await verifyAdmin(req);

    if (!admin) {
      _res['message'] = MSG_ERROR_401;
      return NextResponse.json(_res, { status: 401 });
    }

    const androindCount = await db.purchaseTransactions.count({
      where: {
        device: 'Android',
      },
    });

    const iOSCount = await db.purchaseTransactions.count({
      where: {
        device: 'iOS',
      },
    });

    if (androindCount !== undefined && iOSCount !== undefined) {
      _res['success'] = true;
      _res['data'] = {
        total: [
          {
            label: 'Android',
            value: androindCount,
          },
          {
            label: 'iOS',
            value: iOSCount,
          },
        ],
      };

      return NextResponse.json(_res, { status: 201 });
    }

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
