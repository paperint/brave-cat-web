import { NextRequest, NextResponse } from "next/server";

import { MSG_ERROR_401 } from "@/constant/message";
import {
  generateResponseWithPagination,
  handleExaption,
} from "@/lib/api-utils";
import { db } from "@/lib/db";
import { verifyAdmin } from "@/lib/token-verification";

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponseWithPagination();
    _res["data"] = [];

    const { code, status, page, perPage } = await req.json();

    const admin = await verifyAdmin(req);

    if (!admin) {
      _res["message"] = MSG_ERROR_401;
      return NextResponse.json(_res, { status: 401 });
    }

    const query: any = {
      where: {
        code: {
          contains: code ?? "",
        },
        ...(status === "ACTIVE"
          ? {
              expiredAt: {
                gte: new Date(),
              },
            }
          : status === "EXPIRED"
            ? {
                expiredAt: {
                  lte: new Date(),
                },
                usedById: { isSet: false },
              }
            : status === "USED"
              ? {
                  email: {
                    not: null,
                  },
                }
              : {}),
      },
    };

    const [codes, count] = await db.$transaction([
      db.codeReward.findMany({
        skip: page == 1 ? 0 : (page - 1) * perPage,
        take: perPage,
        orderBy: [
          {
            expiredAt: "desc",
          },
        ],

        where: query.where,
      }),

      db.codeReward.count({ where: query.where }),
    ]);

    _res["success"] = true;
    _res["message"] = "Success";
    _res["data"] = [...codes];
    _res["pagination"]["page"] = page;
    _res["pagination"]["perPage"] = perPage;
    _res["pagination"]["total"] = count;
    _res["pagination"]["totalPages"] = Math.ceil(count / perPage);

    return NextResponse.json(_res, { status: 201 });
  } catch (error) {
    const _res = handleExaption(error);
    _res["data"] = [];
    return NextResponse.json(_res, { status: 201 });
  }
}
