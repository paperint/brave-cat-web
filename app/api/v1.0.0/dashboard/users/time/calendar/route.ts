import { MSG_ERROR_401, MSG_ERROR_500 } from "@/constant/message";
import { generateResponse, handleExaption } from "@/lib/api-utils";
import { db } from "@/lib/db";
import { verifyAdmin } from "@/lib/token-verification";
import dayjs from "dayjs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponse();
    const admin = await verifyAdmin(req);

    if (!admin) {
      _res["message"] = MSG_ERROR_401;
      return NextResponse.json(_res, { status: 401 });
    }

    const today = new Date();
    const thisYear = today.getFullYear();
    const prevYear = thisYear - 1;
    const nextYear = thisYear + 1;

    const firstDayOfThisYear = dayjs().startOf("year");
    const lastDayOfThisYear = dayjs().endOf("year");
    const firstDayOfPrevYear = dayjs().subtract(1, "year").startOf("year");
    const lastDayOfPrevYear = dayjs().subtract(1, "year").endOf("year");
    const firstDayOfNextYear = dayjs().add(1, "year").startOf("year");
    const lastDayOfNextYear = dayjs().add(1, "year").endOf("year");

    const createPipeline = (startDate: dayjs.Dayjs, endDate: dayjs.Dayjs) => [
      {
        $match: {
          $expr: {
            $and: [
              {
                $gte: [
                  "$createdAt",
                  { $dateFromString: { dateString: startDate.toISOString() } },
                ],
              },
              {
                $lt: [
                  "$createdAt",
                  { $dateFromString: { dateString: endDate.toISOString() } },
                ],
              },
            ],
          },
        },
      },
      {
        $group: {
          _id: {
            dayOfYear: { $dayOfYear: "$createdAt" },
            year: { $year: "$createdAt" },
            userId: "$userId",
          },
        },
      },
      {
        $group: {
          _id: {
            dayOfYear: "$_id.dayOfYear",
            year: "$_id.year",
          },
          total: { $sum: 1 },
        },
      },
    ];

    const countThisYear = await db.gameTransactions.aggregateRaw({
      pipeline: createPipeline(firstDayOfThisYear, lastDayOfThisYear),
    });

    const countPrevYear = await db.gameTransactions.aggregateRaw({
      pipeline: createPipeline(firstDayOfPrevYear, lastDayOfPrevYear),
    });

    const countNextYear = await db.gameTransactions.aggregateRaw({
      pipeline: createPipeline(firstDayOfNextYear, lastDayOfNextYear),
    });

    if (!Array.isArray(countThisYear) && !Array.isArray(countPrevYear)) {
      _res["message"] = MSG_ERROR_500;
      return NextResponse.json(_res, { status: 201 });
    }

    const diffThisYear = lastDayOfThisYear.diff(firstDayOfThisYear, "day");
    const diffPrevYear = lastDayOfPrevYear.diff(firstDayOfPrevYear, "day");
    const diffNextYear = lastDayOfNextYear.diff(firstDayOfNextYear, "day");

    let thisYearCount = Array(diffThisYear + 1).fill(0);
    let prevYearCount = Array(diffPrevYear + 1).fill(0);
    let nextYearCount = Array(diffNextYear + 1).fill(0);

    let thisYearMax = 0;
    let thisYearMin = 0;
    let prevYearMax = 0;
    let prevYearMin = 0;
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
        prevYearCount[c._id.dayOfYear - 1] = c.total;
      });
      const totals = countPrevYear.map((c) => c.total);
      prevYearMax = Math.max(...totals, prevYearMax);
      prevYearMin = Math.min(...totals, prevYearMin);
    }

    if (Array.isArray(countNextYear) && countNextYear.length > 0) {
      countNextYear.forEach((c) => {
        nextYearCount[c._id.dayOfYear - 1] = c.total;
      });
      const totals = countNextYear.map((c) => c.total);
      nextYearMax = Math.max(...totals, nextYearMax);
      nextYearMin = Math.min(...totals, nextYearMin);
    }

    _res["success"] = true;
    _res["message"] = "Success";
    _res["data"] = {
      data: [
        { year: prevYear, value: prevYearCount },
        { year: thisYear, value: thisYearCount },
        { year: nextYear, value: nextYearCount },
      ],
      min: Math.min(thisYearMin, prevYearMin, nextYearMin),
      max: Math.max(thisYearMax, prevYearMax, nextYearMax),
    };

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);
    return NextResponse.json(_res, { status: 201 });
  }
}
