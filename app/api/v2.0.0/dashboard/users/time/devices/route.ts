import { NextRequest, NextResponse } from "next/server";

import { MSG_ERROR_401, MSG_ERROR_500 } from "@/constant/message";
import {
  generateResponse,
  handleExaption,
  validateFields,
} from "@/lib/api-utils";
import { db } from "@/lib/db";
import { verifyAdmin } from "@/lib/token-verification";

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

    const start = new Date(params.date);
    const end = new Date(params.date);
    end.setDate(end.getDate() + 1);

    const findGameTransaction = await db.gameTransactions.findMany({
      where: {
        createdAt: {
          gte: start,
          lte: end,
        },
      },
    });

    if (!findGameTransaction) {
      _res["message"] = MSG_ERROR_500;
      return NextResponse.json(_res, { status: 201 });
    }

    const xAxisLabels = Array.from({ length: 24 }, (_, i) => `${i}`);

    let hourlyCountWeb = Array(24).fill(0);
    let hourlyCountAndroid = Array(24).fill(0);
    let hourlyCountiOS = Array(24).fill(0);

    findGameTransaction.forEach((trans) => {
      const hour = new Date(trans.createdAt).getHours();
      if (trans.device === "Web") {
        hourlyCountWeb[hour]++;
      } else if (trans.device === "Android") {
        hourlyCountAndroid[hour]++;
      } else if (trans.device === "iOS") {
        hourlyCountiOS[hour]++;
      }
    });

    _res["success"] = true;
    _res["message"] = "Success";
    _res["data"] = {
      xAisLabels: xAxisLabels,
      data: [
        { label: "Web", value: hourlyCountWeb },
        { label: "Android", value: hourlyCountAndroid },
        { label: "iOS", value: hourlyCountiOS },
      ],
    };

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
