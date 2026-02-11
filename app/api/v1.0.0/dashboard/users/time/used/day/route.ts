import { NextRequest, NextResponse } from 'next/server';

import { MSG_ERROR_401, MSG_ERROR_500 } from '@/constant/message';
import { generateResponse, handleExaption, validateFields } from '@/lib/api-utils';
import { db } from '@/lib/db';
import { verifyAdmin } from '@/lib/token-verification';
import dayjs from 'dayjs';
import 'dayjs/locale/th';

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

    const date = dayjs(params.date).toISOString();

    const startOfDay = dayjs(params.date).startOf('day').toISOString();
    const endOfDay = dayjs(params.date).endOf('day').toISOString();

    const findUsedTime = await db.gameTransactions.aggregateRaw({
      pipeline: [
        {
          $match: {
            $expr: {
              $and: [
                { $gte: ['$createdAt', { $dateFromString: { dateString: startOfDay } }] },
                { $lt: ['$createdAt', { $dateFromString: { dateString: endOfDay } }] },
              ],
            },
          },
        },
        {
          $group: {
            _id: {
              date: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
              timeRange: {
                $cond: {
                  if: { $lt: ['$time', 1 * 60] },
                  then: 'น้อยกว่า 1 นาที',
                  else: {
                    $cond: {
                      if: { $lt: ['$time', 3 * 60] },
                      then: '1 นาที - 3 นาที',
                      else: {
                        $cond: {
                          if: { $lt: ['$time', 5 * 60] },
                          then: '3 นาที - 5 นาที',
                          else: 'มากกว่า 5 นาที',
                        },
                      },
                    },
                  },
                },
              },
            },
            total: { $sum: 1 },
          },
        },
      ],
    });

    if (!findUsedTime || !Array.isArray(findUsedTime)) {
      _res['message'] = MSG_ERROR_500;
      return NextResponse.json(_res, { status: 201 });
    }

    const labels = ['น้อยกว่า 1 นาที', '1 นาที - 3 นาที', '3 นาที - 5 นาที', 'มากกว่า 5 นาที'];

    let result = labels.map((label) => {
      let dayData = findUsedTime.filter(
        (item: any) => item._id.date === dayjs(date).format('YYYY-MM-DD')
      );
      let found = dayData.find((item: any) => item._id.timeRange === label);
      return { label, value: [found ? found.total : 0] };
    });

    _res['success'] = true;
    _res['message'] = 'Success';
    _res['data'] = {
      xAxisLabels: [dayjs(date).locale('th').format('D MMM')],
      data: result,
    };

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
