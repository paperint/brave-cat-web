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

    const result = await db.guestUser.count({
      where: {
        device: 'Android',
      },
    });

    // const result = await db.codeReward.count();
    const totalGuestUserPrevMonth = await db.guestUser.count({
      where: {
        device: 'Android',
        createdAt: {
          lt: startCurrentMonth,
          gte: startPrevMonth,
        },
      },
    });
    const totalGuestUserCurrentMonth = await db.guestUser.count({
      where: {
        device: 'Android',
        createdAt: {
          gte: startCurrentMonth,
          lt: startNextMonth,
        },
      },
    });

    if (
      result !== undefined &&
      totalGuestUserPrevMonth !== undefined &&
      totalGuestUserCurrentMonth !== undefined
    ) {
      _res['success'] = true;
      _res['data'] = {
        total: result,
        change: parseFloat(toPercentFormat(totalGuestUserCurrentMonth, totalGuestUserPrevMonth)),
      };
    }

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
