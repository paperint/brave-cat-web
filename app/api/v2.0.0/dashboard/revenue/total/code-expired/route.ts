import { MSG_ERROR_401 } from '@/constant/message';
import { generateResponse, handleExaption } from '@/lib/api-utils';
import { db } from '@/lib/db';
import { toPercentFormat } from '@/lib/number';
import { verifyAdmin } from '@/lib/token-verification';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponse();

    const admin = await verifyAdmin(req);

    if (!admin) {
      _res['message'] = MSG_ERROR_401;
      return NextResponse.json(_res, { status: 401 });
    }

    const today = new Date();
    const startCurrentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const startNextMonth = new Date(today.getFullYear(), today.getMonth() + 1, 1);
    const startPrevMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);

    const result = await db.codeReward.count({
      where: {
        usedById: { isSet: false },
        expiredAt: {
          lt: today,
        },
      },
    });

    const totalCodeExpiredPrevMonth = await db.codeReward.count({
      where: {
        usedById: { isSet: false },
        expiredAt: {
          gte: startPrevMonth,
          lt: startCurrentMonth,
        },
      },
    });

    const totalCodeExpiredThisMonth = await db.codeReward.count({
      where: {
        usedById: { isSet: false },
        expiredAt: {
          gte: startCurrentMonth,
          lt: today,
        },
      },
    });

    if (
      result !== undefined &&
      totalCodeExpiredPrevMonth !== undefined &&
      totalCodeExpiredThisMonth !== undefined
    ) {
      _res['success'] = true;
      _res['data'] = {
        total: result,
        change: parseFloat(toPercentFormat(totalCodeExpiredThisMonth, totalCodeExpiredPrevMonth)),
      };
    }

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
