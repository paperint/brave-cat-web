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

    const dayCount = dayjs(params.date).daysInMonth();

    let arrayMonth = [];

    for (let i = 1; i <= dayCount; i++) {
      let dayInMonth = dayjs(params.date).date(i).format('YYYY-MM-DD');

      arrayMonth.push(dayInMonth);
    }

    let arrayWeek = [];
    for (let i = 0; i < arrayMonth.length; i += 7) {
      let start = dayjs(arrayMonth[i]).locale('th').format('D MMM');
      let endIndex = i + 6 < arrayMonth.length ? i + 6 : arrayMonth.length - 1;
      let end = dayjs(arrayMonth[endIndex]).locale('th').format('D MMM');

      let startOfWeek = dayjs(arrayMonth[i]).toISOString();
      let endOfWeek = dayjs(arrayMonth[endIndex]).add(1, 'day').toISOString();

      const findUsedTime = await db.gameTransactions.aggregateRaw({
        pipeline: [
          {
            $match: {
              $expr: {
                $and: [
                  {
                    $gte: ['$createdAt', { $dateFromString: { dateString: startOfWeek } }],
                  },
                  {
                    $lt: ['$createdAt', { $dateFromString: { dateString: endOfWeek } }],
                  },
                ],
              },
            },
          },
          {
            $group: {
              _id: {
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

      arrayWeek.push({ label: `${start} - ${end}`, value: findUsedTime });
    }

    const labels = ['น้อยกว่า 1 นาที', '1 นาที - 3 นาที', '3 นาที - 5 นาที', 'มากกว่า 5 นาที'];

    let result = labels.map((label) => {
      let values = arrayWeek.map((week) => {
        if (Array.isArray(week.value)) {
          let found = week.value.find((item: any) => item._id.timeRange === label);
          return found ? found.total : 0;
        } else {
          return 0;
        }
      });
      return { label, value: values };
    });

    _res['success'] = true;
    _res['message'] = 'Success';
    _res['data'] = {
      xAxisLabels: arrayWeek.map((week) => week.label),
      data: result,
    };

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
