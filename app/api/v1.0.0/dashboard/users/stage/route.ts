import { NextRequest, NextResponse } from 'next/server';

import { MSG_ERROR_401, MSG_ERROR_500 } from '@/constant/message';
import { generateResponse, handleExaption } from '@/lib/api-utils';
import { db } from '@/lib/db';
import { verifyAdmin } from '@/lib/token-verification';

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponse();

    const admin = await verifyAdmin(req);

    if (!admin) {
      _res['message'] = MSG_ERROR_401;
      return NextResponse.json(_res, { status: 401 });
    }

    const findUserStageIOS = await db.playerData.groupBy({
      by: ['currentWorld', 'currentStage'],
      _count: {
        _all: true,
      },
      where: {
        device: 'iOS',
      },
    });

    const findUserStageAndroid = await db.playerData.groupBy({
      by: ['currentWorld', 'currentStage'],
      _count: {
        _all: true,
      },
      where: {
        device: 'Android',
      },
    });

    if (!findUserStageIOS) {
      _res['message'] = MSG_ERROR_500;
      return NextResponse.json(_res, { status: 201 });
    }
    let xAxisLabels = [];
    let iOSStage = [];
    let androidStage = [];
    for (let i = 1; i <= 4; i++) {
      for (let j = 1; j <= 10; j++) {
        let stage =
          findUserStageIOS.find((stage) => stage.currentWorld === i && stage.currentStage === j)
            ?._count._all || 0;

        iOSStage.push(stage);
        xAxisLabels.push(`${i}-${j}`);
      }
    }

    for (let i = 1; i <= 4; i++) {
      for (let j = 1; j <= 10; j++) {
        let stage =
          findUserStageAndroid.find((stage) => stage.currentWorld === i && stage.currentStage === j)
            ?._count._all || 0;

        androidStage.push(stage);
      }
    }

    _res['success'] = true;
    _res['message'] = 'Success';
    _res['data'] = {
      xAxisLabels,
      data: [
        { label: 'iOS', value: iOSStage },
        { label: 'Android', value: androidStage },
      ],
    };

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
