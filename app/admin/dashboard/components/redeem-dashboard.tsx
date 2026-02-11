'use client';

import {
  URL_PURCHASE_DAY,
  URL_PURCHASE_DEVICES,
  URL_REDEEM_DEVICES,
  URL_TIME_REDEEM_DAY,
  URL_TOTAL_CODE_STATUS,
} from '@/constant/url';
import RedeemCardDashboard from './card/redeem-card';
import DoughnutChartCard from './doughnut-chart/doughnut-chart-card';
import LineChartSection from './line-chart/line-chart-section';

type Props = {};

const label = ['Android', 'iOS'];
const redemtionLabel = ['Android', 'iOS', 'Web'];

const RedeemDashboard = (props: Props) => {
  return (
    <div className="grid grid-cols-12 gap-4 w-full mx-auto py-6">
      <p className="font-bold text-xl col-span-12"> Purchase & Redeem Code </p>
      <div className="col-span-12">
        <RedeemCardDashboard />
      </div>
      <div className="col-span-4">
        <DoughnutChartCard
          url={URL_PURCHASE_DEVICES}
          title="อุปกรณ์ที่ใช้ซื้อของ"
          chartName="Device"
        />
      </div>
      <div className="col-span-8">
        <LineChartSection title="ช่วงเวลาที่ซื้อของ" url={URL_PURCHASE_DAY} />
      </div>
      <div className="col-span-6">
        <LineChartSection title="ช่วงเวลาที่ใช้โค้ด" url={URL_TIME_REDEEM_DAY} />
      </div>
      <div className="col-span-3">
        <DoughnutChartCard url={URL_TOTAL_CODE_STATUS} title="สถานะของโค้ด" chartName="Redemtion" />
      </div>
      <div className="col-span-3">
        <DoughnutChartCard url={URL_REDEEM_DEVICES} title="อุปกรณ์ที่ใช้โค้ด" chartName="Device" />
      </div>
    </div>
  );
};

export default RedeemDashboard;
