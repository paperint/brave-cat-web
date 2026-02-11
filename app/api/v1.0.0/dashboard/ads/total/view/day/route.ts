import { NextRequest, NextResponse } from "next/server";

import { MSG_ERROR_401, MSG_ERROR_500 } from "@/constant/message";
import {
  generateResponse,
  handleExaption,
  validateFields,
} from "@/lib/api-utils";
import { db } from "@/lib/db";
import { verifyAdmin } from "@/lib/token-verification";
import dayjs from "dayjs";
import "dayjs/locale/th";

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponse();

    const admin = await verifyAdmin(req);

    if (!admin) {
      _res["message"] = MSG_ERROR_401;
      return NextResponse.json(_res, { status: 401 });
    }

    const params = await req.json();

    const fieldsValidation = [{ name: "date", type: "string" }];
    const validation = validateFields(params, fieldsValidation);

    if (!validation.success) {
      _res["message"] = validation.message;
      return NextResponse.json(_res, { status: 201 });
    }

    const date = dayjs(params.date).toISOString();

    const listAds = await db.ads.findMany({
      select: {
        name: true,
      },
    });

    if (!listAds || !Array.isArray(listAds)) {
      _res["message"] = MSG_ERROR_500;
      return NextResponse.json(_res, { status: 201 });
    }

    const ads = listAds.map((ad) => ad.name);

    const startOfDay = dayjs(params.date).startOf("day").toISOString();
    const endOfDay = dayjs(params.date).endOf("day").toISOString();

    const findUsedAd = await db.adsTransactions.groupBy({
      by: ["name"],
      where: {
        createdAt: { gte: startOfDay, lt: endOfDay },
      },
      _count: true,
    });

    if (!findUsedAd || !Array.isArray(findUsedAd)) {
      _res["message"] = MSG_ERROR_500;
      return NextResponse.json(_res, { status: 201 });
    }
    let result = ads.map((ad) => {
      const values = findUsedAd.find((item) => item.name === ad)?._count || 0;
      return { label: ad, value: [values] };
    });

    _res["success"] = true;
    _res["message"] = "Success";
    _res["data"] = {
      xAxisLabels: [dayjs(date).locale("th").format("D MMM")],
      data: result,
    };

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
