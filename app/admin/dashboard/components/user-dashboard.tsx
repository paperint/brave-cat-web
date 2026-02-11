'use client';

import {
  URL_TOTAL_DEVICES,
  URL_USER_DAY,
  URL_USER_MONTH,
  URL_USER_STAGE,
  URL_USER_TIME_CALENDAR,
  URL_USER_TIME_DEVICES,
  URL_USER_WEEK,
  URL_USER_WORLD,
} from '@/constant/url';
import BarChartSection from './bar-chart/bar-chart-section';
import CalendarChartSection from './calendar-chart/calendar-chart-section';
import UserCard from './card/user-card';
import DoughnutChartCard from './doughnut-chart/doughnut-chart-card';
import LineChartCard from './line-chart/line-chart-card';
import LineChartSection from './line-chart/line-chart-section';
import OnlineSection from './online-section';

type Props = {};

const label = ['Android', 'iOS', 'Web'];
const labelStage = ['Android', 'iOS'];

const UserDashboard = (props: Props) => {
  return (
    <div className="grid grid-cols-12 gap-4 w-full mx-auto py-6">
      <div className=" col-span-12 flex justify-between items-center pr-4">
        <p className="font-bold text-xl"> Users </p>
        <OnlineSection />
      </div>

      <div className="col-span-12">
        <UserCard />
      </div>
      <div className="col-span-12">
        <BarChartSection
          urlMonth={URL_USER_MONTH}
          urlWeek={URL_USER_WEEK}
          urlDay={URL_USER_DAY}
          title="ระยะเวลาที่ผู้เล่นใช้ในการเล่นเกมในแต่ละด่าน"
        />
      </div>
      <div className="col-span-8">
        <LineChartSection title="อุปกรณ์ที่ผู่เล่นใช้" url={URL_USER_TIME_DEVICES} />
      </div>
      <div className="col-span-4">
        <DoughnutChartCard
          url={URL_TOTAL_DEVICES}
          title="อุปกรณ์ที่ผู่เล่นใช้"
          chartName="Device"
        />
      </div>
      <div className="col-span-4">
        <DoughnutChartCard url={URL_USER_WORLD} title="World" chartName="World" />
      </div>
      <div className="col-span-8">
        <LineChartCard title="ด่านสูงสุดที่ผู้เล่นไปถึง" url={URL_USER_STAGE} />
      </div>
      <div className="col-span-12">
        <CalendarChartSection title="จำนวนผู้เล่นในแต่ละวัน" url={URL_USER_TIME_CALENDAR} />
      </div>
    </div>
  );
};

export default UserDashboard;
