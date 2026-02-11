'use client';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useState } from 'react';
import CalendarDayBar from '../calendar-chart/calendar-day-bar';
import CalendarMonth from '../calendar-chart/calendar-month';
import CalendarWeek from '../calendar-chart/calendar-week';
import BarChart from './bar-chart';

type Props = {
  urlMonth: string;
  urlWeek: string;
  urlDay: string;
  title: string;
};

const BarChartSection = (props: Props) => {
  const { urlMonth, urlWeek, urlDay, title } = props;
  const [data, setData] = useState<any>(null);

  return (
    <Card className="w-full">
      <CardHeader className="py-2">
        <Tabs defaultValue="Month" className="flex items-center justify-between gap-12">
          <h4 className="flex-1 w-fit font-bold">{title}</h4>
          <TabsList className="grid grid-cols-3 rounded-lg">
            <TabsTrigger value="Month" className="rounded-lg text-xs font-bold">
              รายเดือน
            </TabsTrigger>
            <TabsTrigger value="Week" className="rounded-lg text-xs font-bold">
              รายสัปดาห์
            </TabsTrigger>
            <TabsTrigger value="Day" className="rounded-lg text-xs font-bold">
              รายวัน
            </TabsTrigger>
          </TabsList>
          <TabsContent value="Month" className="flex-1">
            <div className="float-end">
              <CalendarMonth setData={setData} url={urlMonth} />
            </div>
          </TabsContent>
          <TabsContent value="Week" className="flex-1">
            <div className=" float-end">
              <CalendarWeek setData={setData} url={urlWeek} />
            </div>
          </TabsContent>
          <TabsContent value="Day" className="flex-1">
            <div className=" float-end">
              <CalendarDayBar setData={setData} url={urlDay} />
            </div>
          </TabsContent>
        </Tabs>
      </CardHeader>
      <CardContent>
        {data ? (
          <div className="relative w-full h-64">{data && <BarChart data={data} />}</div>
        ) : (
          <div className="size-36 mx-auto">
            <span className="icon-[line-md--loading-twotone-loop] h-full w-full text-yellow-500"></span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default BarChartSection;
