import { NextRequest, NextResponse } from 'next/server';

import { MSG_ERROR_401, MSG_ERROR_500 } from '@/constant/message';
import { generateResponse, handleExaption, validateFields } from '@/lib/api-utils';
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

    const params = await req.json();
    const fieldsValidation = [{ name: 'date', type: 'string' }];
    const validation = validateFields(params, fieldsValidation);

    if (!validation.success) {
      _res['message'] = validation.message;
      return NextResponse.json(_res, { status: 201 });
    }

    const start = new Date(params.date);
    const end = new Date(params.date);
    end.setDate(end.getDate() + 1);

    const findRedeemOnday = await db.codeReward.findMany({
      where: {
        usedById: { not: null },
        updatedAt: {
          gte: start,
          lte: end,
        },
      },
    });

    if (!findRedeemOnday) {
      _res['message'] = MSG_ERROR_500;
      return NextResponse.json(_res, { status: 201 });
    }

    let hourlyCountWeb = Array(24).fill(0);
    let hourlyCountAndroid = Array(24).fill(0);
    let hourlyCountiOS = Array(24).fill(0);

    findRedeemOnday.forEach((code) => {
      const hour = new Date(code.updatedAt).getHours();
      if (code.device === 'Web') {
        hourlyCountWeb[hour]++;
      } else if (code.device === 'Android') {
        hourlyCountAndroid[hour]++;
      } else if (code.device === 'iOS') {
        hourlyCountiOS[hour]++;
      }
    });

    const xAxisLabels = Array.from({ length: 24 }, (_, i) => `${i}`);

    _res['success'] = true;
    _res['message'] = 'Success';
    _res['data'] = {
      xAxisLabels,
      data: [
        { label: 'Web', value: hourlyCountWeb },
        { label: 'Android', value: hourlyCountAndroid },
        { label: 'iOS', value: hourlyCountiOS },
      ],
    };

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
