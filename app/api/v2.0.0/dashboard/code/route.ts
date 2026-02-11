import { MSG_ERROR_401 } from '@/constant/message';
import { generateResponse, handleExaption } from '@/lib/api-utils';
import { db } from '@/lib/db';
import { toPercentFormat } from '@/lib/number';
import { verifyAdmin } from '@/lib/token-verification';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponse();

    const admin = await verifyAdmin(req);

    if (!admin) {
      _res['message'] = MSG_ERROR_401;
      return NextResponse.json(_res, { status: 401 });
    }

    const today = new Date();
    const thisMonth = today.getMonth() + 1;
    const thisYear = today.getFullYear();
    const thisDate = today.getDate();

    const [
      totalCode,
      codeUsed,
      codeExpired,
      totalThisMonth,
      totalPrevMonth,
      codeUsedThisMonth,
      codeUsedPrevMonth,
      codeExpiredThisMonth,
      codeExpiredPrevMonth,
    ] = await db.$transaction([
      db.codeReward.count(),
      db.codeReward.count({
        where: {
          usedById: { not: null },
        },
      }),
      db.codeReward.findMany({ where: { expiredAt: { lte: new Date() } } }),
      // db.codeReward.aggregateRaw({
      //   pipeline: [
      //     {
      //       $match: {
      //         usedById: null,
      //         $expr: {
      //           $lte: [
      //             '$expiredAt',
      //             {
      //               $dateFromString: {
      //                 dateString: today,
      //               },
      //             },
      //           ],
      //         },
      //       },
      //     },
      //     {
      //       $count: 'totalCodeExpired',
      //     },
      //   ],
      // }),
      db.codeReward.aggregateRaw({
        pipeline: [
          {
            $project: {
              createdAt: 1,
              year: { $year: '$createdAt' },
              month: { $month: '$createdAt' },
            },
          },
          {
            $match: {
              year: thisYear,
              month: thisMonth,
            },
          },
          {
            $count: 'totalCodeThisMonth',
          },
        ],
      }),
      db.codeReward.aggregateRaw({
        pipeline: [
          {
            $project: {
              createdAt: 1,
              year: { $year: '$createdAt' },
              month: { $month: '$createdAt' },
            },
          },
          {
            $match: {
              year: thisYear,
              month: thisMonth - 1,
            },
          },
          {
            $count: 'totalCodePrevMonth',
          },
        ],
      }),
      db.codeReward.aggregateRaw({
        pipeline: [
          {
            $project: {
              usedById: 1,
              updatedAt: 1,
              year: { $year: '$updatedAt' },
              month: { $month: '$updatedAt' },
            },
          },
          {
            $match: {
              usedById: { $exists: true },
              year: thisYear,
              month: thisMonth,
            },
          },
          {
            $count: 'codeUsedThisMonth',
          },
        ],
      }),
      db.codeReward.aggregateRaw({
        pipeline: [
          {
            $project: {
              usedById: 1,
              updatedAt: 1,
              year: { $year: '$updatedAt' },
              month: { $month: '$updatedAt' },
            },
          },
          {
            $match: {
              usedById: { $exists: true },
              year: thisYear,
              month: thisMonth - 1,
            },
          },
          {
            $count: 'codeUsedPrevMonth',
          },
        ],
      }),
      db.codeReward.aggregateRaw({
        pipeline: [
          {
            $project: {
              usedById: 1,
              updatedAt: 1,
              year: { $year: '$expiredAt' },
              month: { $month: '$expiredAt' },
              date: { $date: '$expiredAt' },
            },
          },
          {
            $match: {
              usedById: null,
              year: thisYear,
              month: thisMonth,
              date: { $lte: thisDate },
            },
          },
          {
            $count: 'codeExpiredThisMonth',
          },
        ],
      }),
      db.codeReward.aggregateRaw({
        pipeline: [
          {
            $project: {
              usedById: 1,
              updatedAt: 1,
              year: { $year: '$expiredAt' },
              month: { $month: '$expiredAt' },
              date: { $date: '$expiredAt' },
            },
          },
          {
            $match: {
              usedById: null,
              year: thisYear,
              month: thisMonth - 1,
              date: { $lte: thisDate },
            },
          },
          {
            $count: 'codeExpiredPrevMonth',
          },
        ],
      }),
    ]);

    const filterCodeExpired = codeExpired.filter((code) => code.usedById == null);
    const totalCodeThisMonthCount =
      Array.isArray(totalThisMonth) && totalThisMonth.length > 0
        ? totalThisMonth[0].totalCodeThisMonth
        : 0;
    const totalCodePrevMonthCount =
      Array.isArray(totalPrevMonth) && totalPrevMonth.length > 0
        ? totalPrevMonth[0].totalCodePrevMonth
        : 0;
    const totalCodeUsedThisMonthCount =
      Array.isArray(codeUsedThisMonth) && codeUsedThisMonth.length > 0
        ? codeUsedThisMonth[0].codeUsedThisMonth
        : 0;
    const totalCodeUsedPrevMonthCount =
      Array.isArray(codeUsedPrevMonth) && codeUsedPrevMonth.length > 0
        ? codeUsedPrevMonth[0].codeUsedPrevMonth
        : 0;
    const totalCodeExpiredThisMonthCount =
      Array.isArray(codeExpiredThisMonth) && codeExpiredThisMonth.length > 0
        ? codeExpiredThisMonth[0].codeExpiredThisMonth
        : 0;
    const totalCodeExpiredPrevMonthCount =
      Array.isArray(codeExpiredPrevMonth) && codeExpiredPrevMonth.length > 0
        ? codeExpiredPrevMonth[0].codeExpiredPrevMonth
        : 0;

    const result = {
      totalCode,
      codeUsed,
      codeExpired: filterCodeExpired.length,
      totalCodeChanged: Number(toPercentFormat(totalCodeThisMonthCount, totalCodePrevMonthCount)),
      totalCodeUsedChange: Number(
        toPercentFormat(totalCodeUsedThisMonthCount, totalCodeUsedPrevMonthCount)
      ),
      totalCodeExpiredChange: Number(
        toPercentFormat(totalCodeExpiredThisMonthCount, totalCodeExpiredPrevMonthCount)
      ),
    };

    _res['success'] = true;
    _res['data'] = result;

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
