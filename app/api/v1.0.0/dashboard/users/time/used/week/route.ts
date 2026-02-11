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

    const fieldsValidation = [
      { name: 'start', type: 'string' },
      { name: 'end', type: 'string' },
    ];
    const validation = validateFields(params, fieldsValidation);

    if (!validation.success) {
      _res['message'] = validation.message;
      return NextResponse.json(_res, { status: 201 });
    }

    const dateDiff = dayjs(params.end).diff(dayjs(params.start), 'day');
    let daysWeek = [];
    for (let i = 0; i <= dateDiff; i++) {
      daysWeek.push(dayjs(params.start).add(i, 'day').format('YYYY-MM-DD'));
    }

    let startOfWeek = dayjs(params.start).toISOString();
    let endOfWeek = dayjs(params.end).toISOString();
    const findUsedTime = await db.gameTransactions.aggregateRaw({
      pipeline: [
        {
          $match: {
            $expr: {
              $and: [
                { $gte: ['$createdAt', { $dateFromString: { dateString: startOfWeek } }] },
                { $lt: ['$createdAt', { $dateFromString: { dateString: endOfWeek } }] },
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
        {
          $sort: { '_id.date': 1 },
        },
      ],
    });

    if (!findUsedTime || !Array.isArray(findUsedTime)) {
      _res['message'] = MSG_ERROR_500;
      return NextResponse.json(_res, { status: 201 });
    }

    const labels = ['น้อยกว่า 1 นาที', '1 นาที - 3 นาที', '3 นาที - 5 นาที', 'มากกว่า 5 นาที'];

    let result = labels.map((label) => {
      let values = daysWeek.map((day) => {
        let dayData = findUsedTime.filter((item: any) => item._id.date === day);
        let found = dayData.find((item: any) => item._id.timeRange === label);
        return found ? found.total : 0;
      });
      return { label, value: values };
    });

    _res['success'] = true;
    _res['message'] = 'Success';
    _res['data'] = {
      xAxisLabels: daysWeek.map((day) => dayjs(day).locale('th').format('D MMM')),
      data: result,
    };

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
