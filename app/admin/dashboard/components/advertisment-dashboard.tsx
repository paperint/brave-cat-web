import {
  URL_ADS_CALENDAR,
  URL_ADS_DAY,
  URL_ADS_DEVICES,
  URL_ADS_MONTH,
  URL_ADS_VIEWS_DEVICES,
  URL_ADS_WEEK,
} from '@/constant/url';
import BarChartSection from './bar-chart/bar-chart-section';
import CalendarChartSection from './calendar-chart/calendar-chart-section';
import AdvertisementCard from './card/advertisment-card';
import DoughnutChartCard from './doughnut-chart/doughnut-chart-card';
import LineChartSection from './line-chart/line-chart-section';
import TotalAds from './total-ads';

type Props = {};

const label = ['Android', 'iOS'];
const doughnutLabel = ['Finish watched', 'Skip Ads'];

const AdvertisementDashboard = (props: Props) => {
  return (
    <div className="grid grid-cols-12 gap-4 w-full mx-auto py-6">
      <div className=" col-span-12 flex justify-between items-center pr-4">
        <p className="font-bold text-xl"> Advertisements </p>
        <TotalAds />
      </div>
      <div className="col-span-12">
        <AdvertisementCard />
      </div>
      <div className="col-span-12">
        <BarChartSection
          urlMonth={URL_ADS_MONTH}
          urlWeek={URL_ADS_WEEK}
          urlDay={URL_ADS_DAY}
          title="จำนวนการดูโฆษณา"
        />
      </div>
      <div className="col-span-8">
        <LineChartSection title="อุปกรณ์ที่ใช้ดูโฆษณา" url={URL_ADS_VIEWS_DEVICES} />
      </div>
      <div className="col-span-4">
        <DoughnutChartCard url={URL_ADS_DEVICES} title="อุปกรณ์ที่ใช้ดูโฆษณา" chartName="Status" />
      </div>
      <div className="col-span-12">
        <CalendarChartSection title="จำนวนการดูโฆษณา" url={URL_ADS_CALENDAR} />
      </div>
    </div>
  );
};

export default AdvertisementDashboard;
