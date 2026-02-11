import { MSG_ERROR_401 } from '@/constant/message';
import { generateResponse, handleExaption } from '@/lib/api-utils';
import { db } from '@/lib/db';
import { toPercentFormat } from '@/lib/number';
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

    const today = new Date();
    const startCurrentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const startNextMonth = new Date(today.getFullYear(), today.getMonth() + 1, 1);
    const startPrevMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);

    const res = await db.adsTransactions.count({});
    const skip = await db.adsTransactions.count({
      where: {
        skip: { not: null },
        end: { not: null },
      },
    });

    const result = res - skip;

    const res2 = await db.adsTransactions.count({
      where: {
        createdAt: {
          lt: startCurrentMonth,
          gte: startPrevMonth,
        },
      },
    });
    const skip2 = await db.adsTransactions.count({
      where: {
        skip: { not: null },
        end: { not: null },
        createdAt: {
          lt: startCurrentMonth,
          gte: startPrevMonth,
        },
      },
    });

    const closeAdsPrevMonth = res2 - skip2;

    const res3 = await db.adsTransactions.count({
      where: {
        createdAt: {
          gte: startCurrentMonth,
          lt: startNextMonth,
        },
      },
    });
    const skip3 = await db.adsTransactions.count({
      where: {
        skip: { not: null },
        end: { not: null },
        createdAt: {
          gte: startCurrentMonth,
          lt: startNextMonth,
        },
      },
    });

    const closeAdsCurrentMonth = res3 - skip3;

    if (
      result !== undefined &&
      closeAdsPrevMonth !== undefined &&
      closeAdsCurrentMonth !== undefined
    ) {
      _res['success'] = true;
      _res['data'] = {
        total: result,
        change: parseFloat(toPercentFormat(closeAdsCurrentMonth, closeAdsPrevMonth)),
      };
    }

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
