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

    const listAds = await db.ads.findMany({
      select: {
        name: true,
      },
    });

    if (!listAds || !Array.isArray(listAds)) {
      _res['message'] = MSG_ERROR_500;
      return NextResponse.json(_res, { status: 201 });
    }

    const ads = listAds.map((ad) => ad.name);

    let startOfWeek = dayjs(params.start).toISOString();
    let endOfWeek = dayjs(params.end).toISOString();

    const findAdsUsed = await db.adsTransactions.aggregateRaw({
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
              name: '$name',
            },
            total: { $sum: 1 },
          },
        },
        {
          $sort: { '_id.date': 1 },
        },
      ],
    });

    if (!findAdsUsed || !Array.isArray(findAdsUsed)) {
      _res['message'] = MSG_ERROR_500;
      return NextResponse.json(_res, { status: 201 });
    }

    let result = ads.map((ad) => {
      let values = daysWeek.map((day) => {
        let dayData = findAdsUsed.filter((item: any) => item._id.date === day);
        let found = dayData.find((item: any) => item._id.name === ad);
        return found ? found.total : 0;
      });
      return { label: ad, value: values };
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
