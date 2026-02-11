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

    const userCounts = await db.user.groupBy({
      by: ['device'],
      _count: {
        _all: true,
      },
    });

    const guestCounts = await db.guestUser.groupBy({
      by: ['device'],
      _count: {
        _all: true,
      },
    });

    const userWeb = userCounts.find((group) => group.device === 'Web')?._count._all || 0;
    const userIOS = userCounts.find((group) => group.device === 'iOS')?._count._all || 0;
    const userAndroid = userCounts.find((group) => group.device === 'Android')?._count._all || 0;

    const guestWeb = guestCounts.find((group) => group.device === 'Web')?._count._all || 0;
    const guestIOS = guestCounts.find((group) => group.device === 'iOS')?._count._all || 0;
    const guestAndroid = guestCounts.find((group) => group.device === 'Android')?._count._all || 0;

    if (userCounts && guestCounts) {
      _res['success'] = true;
      _res['data'] = {
        total: [
          {
            label: 'Web',
            value: userWeb + guestWeb,
          },
          {
            label: 'iOS',
            value: userIOS + guestIOS,
          },
          {
            label: 'Android',
            value: userAndroid + guestAndroid,
          },
        ],
      };
    }

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
