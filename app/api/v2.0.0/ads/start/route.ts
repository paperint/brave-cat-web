import isBetween from "dayjs/plugin/isBetween";
import { NextRequest, NextResponse } from "next/server";

import { MSG_ERROR_401 } from "@/constant/message";
import {
  generateResponse,
  handleExaption,
  validateFields,
} from "@/lib/api-utils";
import { db } from "@/lib/db";
import { verifyToken } from "@/lib/token-verification";
import dayjs from "dayjs";

dayjs.extend(isBetween);

export async function POST(req: NextRequest) {
  try {
    let _res = generateResponse();

    const account = await verifyToken(req);
    if (!account) {
      _res["message"] = MSG_ERROR_401;

      return NextResponse.json(_res, { status: 401 });
    }

    let params = await req.json();

    if (typeof params === "string") {
      params = JSON.parse(params);
    }

    let fieldsValidation;

    fieldsValidation = [{ name: "device", type: "string" }];

    const validation = validateFields(params, fieldsValidation);

    if (validation.success) {
      // // if (user?.deviceId !== account.deviceId) {
      // if (!verifyDevice(req, account)) {
      //   _res['success'] = false;
      //   _res['message'] = MSG_ERROR_401_OLD_DEVICE;
      //   _res['data'] = {};
      //   return NextResponse.json(_res, { status: 401 });
      // }

      const adsList = await db.ads.findMany({
        where: {
          startAt: {
            lte: new Date(),
          },
          expiredAt: {
            gte: new Date(),
          },
        },
        //   orderBy: { views: 'desc' },
      });

      const random = Math.floor(Math.random() * adsList.length);

      let adsSelected = adsList[random];

      if (adsSelected) {
        await db.ads.update({
          where: {
            id: adsSelected.id,
          },
          data: {
            views: {
              increment: 1,
            },
          },
        });

        const adsTransactions = await db.adsTransactions.create({
          data: {
            device: params.device,
            adId: adsSelected.id,
            name: adsSelected.name,
          },
        });

        // const url = await request(URL_DOWNLOAD, { name: adsSelected.url });
        // if (url.success) {
        //   _res['success'] = true;
        //   _res['message'] = 'Success';
        //   _res['data'] = adsSelected
        //     ? { ...adsSelected, id: adsTransactions.id, url: url.data }
        //     : {};

        //   return NextResponse.json(_res, { status: 201 });
        // } else {
        //   _res['message'] = 'Cannot created link ads.';

        //   return NextResponse.json(_res, { status: 201 });
        // }
        const url =
          "https://ykkhjzaoorjkjhtbroxp.supabase.co/storage/v1/object/public/video/ninninrun.mp4";

        if (url) {
          _res["success"] = true;
          _res["message"] = "Success";
          _res["data"] = adsSelected
            ? { ...adsSelected, id: adsTransactions.id, url: url }
            : {};

          return NextResponse.json(_res, { status: 201 });
        } else {
          _res["message"] = "Cannot created link ads.";

          return NextResponse.json(_res, { status: 201 });
        }
      } else {
        _res["message"] = "Ads not found";

        return NextResponse.json(_res, { status: 201 });
      }
    } else {
      _res["message"] = validation.message;

      return NextResponse.json(_res, { status: 201 });
    }
  } catch (error) {
    const _res = handleExaption(error);

    return NextResponse.json(_res, { status: 201 });
  }
}
