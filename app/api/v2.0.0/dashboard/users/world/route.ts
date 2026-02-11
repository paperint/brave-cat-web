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

    const currentWorld = await db.playerData.groupBy({
      by: ['currentWorld'],
      _count: {
        _all: true,
      },
    });

    const world1 = currentWorld.find((world) => world.currentWorld === 1)?._count._all || 0;
    const world2 = currentWorld.find((world) => world.currentWorld === 2)?._count._all || 0;
    const world3 = currentWorld.find((world) => world.currentWorld === 3)?._count._all || 0;
    const world4 = currentWorld.find((world) => world.currentWorld === 4)?._count._all || 0;

    if (currentWorld) {
      _res['success'] = true;
      _res['data'] = {
        total: [
          {
            label: 'World 1',
            value: world1,
          },
          {
            label: 'World 2',
            value: world2,
          },
          {
            label: 'World 3',
            value: world3,
          },
          {
            label: 'World 4',
            value: world4,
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
