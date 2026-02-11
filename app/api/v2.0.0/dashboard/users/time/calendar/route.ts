import { NextRequest, NextResponse } from 'next/server';

import { MSG_ERROR_401, MSG_ERROR_500 } from '@/constant/message';
import { generateResponse, handleExaption } from '@/lib/api-utils';
import { db } from '@/lib/db';
import { verifyAdmin } from '@/lib/token-verification';
import dayjs from 'dayjs';

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponse();

    const admin = await verifyAdmin(req);

    if (!admin) {
      _res['message'] = MSG_ERROR_401;
      return NextResponse.json(_res, { status: 401 });
    }

    const today = new Date();
    const thisYear = today.getFullYear();
    const nextYear = thisYear + 1;

    const firstDayOfThisYear = dayjs().startOf('year');
    const lastDayOfThisYear = dayjs().endOf('year');

    const firstDayOfNextYear = dayjs().add(1, 'year').startOf('year');
    const lastDayOfNextYear = dayjs().add(1, 'year').endOf('year');

    const countThisYear = await db.gameTransactions.aggregateRaw({
      pipeline: [
        {
          $match: {
            $expr: {
              $and: [
                {
                  $gte: [
                    '$createdAt',
                    {
                      $dateFromString: {
                        dateString: firstDayOfThisYear.toISOString(),
                      },
                    },
                  ],
                },
                {
                  $lt: [
                    '$createdAt',
                    {
                      $dateFromString: {
                        dateString: lastDayOfThisYear.toISOString(),
                      },
                    },
                  ],
                },
              ],
            },
          },
        },
        {
          $group: {
            _id: {
              dayOfYear: { $dayOfYear: '$createdAt' },
              year: { $year: '$createdAt' },
            },
            total: { $sum: 1 },
          },
        },
      ],
    });

    const countPrevYear = await db.gameTransactions.aggregateRaw({
      pipeline: [
        {
          $match: {
            $expr: {
              $and: [
                {
                  $gte: [
                    '$createdAt',
                    {
                      $dateFromString: {
                        dateString: firstDayOfNextYear.toISOString(),
                      },
                    },
                  ],
                },
                {
                  $lt: [
                    '$createdAt',
                    {
                      $dateFromString: {
                        dateString: lastDayOfNextYear.toISOString(),
                      },
                    },
                  ],
                },
              ],
            },
          },
        },
        {
          $group: {
            _id: {
              dayOfYear: { $dayOfYear: '$createdAt' },
              year: { $year: '$createdAt' },
            },
            total: { $sum: 1 },
          },
        },
      ],
    });

    if (!Array.isArray(countThisYear) && !Array.isArray(countPrevYear)) {
      _res['message'] = MSG_ERROR_500;
      return NextResponse.json(_res, { status: 201 });
    }

    const diffThisYear = lastDayOfThisYear.diff(firstDayOfThisYear, 'day');
    const diffPrevYear = lastDayOfNextYear.diff(firstDayOfNextYear, 'day');

    let thisYearCount = Array(diffThisYear + 1).fill(0);
    let nextYearCount = Array(diffPrevYear + 1).fill(0);

    let thisYearMax = 0;
    let thisYearMin = 0;
    let nextYearMax = 0;
    let nextYearMin = 0;

    if (Array.isArray(countThisYear) && countThisYear.length > 0) {
      countThisYear.forEach((c) => {
        thisYearCount[c._id.dayOfYear - 1] = c.total;
      });

      const totals = countThisYear.map((c) => c.total);
      thisYearMax = Math.max(...totals, thisYearMax);
      thisYearMin = Math.min(...totals, thisYearMin);
    }

    if (Array.isArray(countPrevYear) && countPrevYear.length > 0) {
      countPrevYear.forEach((c) => {
        nextYearCount[c._id.dayOfYear - 1] = c.total;
      });
      const totals = countPrevYear.map((c) => c.total);
      nextYearMax = Math.max(...totals, thisYearMax);
      nextYearMin = Math.min(...totals, thisYearMin);
    }

    _res['success'] = true;
    _res['message'] = 'Success';
    _res['data'] = {
      data: [
        { year: thisYear, value: thisYearCount },
        { year: nextYear, value: nextYearCount },
      ],
      max: Math.max(thisYearMax, nextYearMax),
      min: Math.min(thisYearMin, nextYearMin),
    };

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
