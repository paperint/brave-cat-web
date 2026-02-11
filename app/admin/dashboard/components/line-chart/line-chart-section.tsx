'use client';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { request } from '@/lib/request';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import CalendarDay from '../calendar-chart/calendar-day';
import LineChart from './line-chart';

type Props = {
  title: string;
  url: string;
};

const LineChartSection = (props: Props) => {
  const { title, url } = props;
  const [date, setDate] = useState<string>('');
  const [data, setData] = useState<any>(null);
  const [newDate, setNewDate] = useState(new Date());
  const [loading, setLoading] = useState<boolean>(false);

  const requestData = async () => {
    try {
      setLoading(true);
      setData(null);
      const res = await request(url, { date: dayjs(newDate).format('YYYY-MM-DD') });

      if (res && res.success) {
        setData(res.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    requestData();
  }, [date]);

  return (
    <Card className="w-full h-full">
      <CardHeader className="flex flex-row items-center justify-between px-6 py-4">
        <h4 className="font-bold">{title}</h4>
        <CalendarDay setDate={setDate} date={date} setNewDate={setNewDate} />
      </CardHeader>
      <CardContent className="h-full">
        {loading ? (
          <div className="mx-auto size-40">
            <span className="icon-[line-md--loading-twotone-loop] h-full w-full text-yellow-500"></span>
          </div>
        ) : (
          <div className="relative w-full h-52">{data && <LineChart data={data} />}</div>
        )}
      </CardContent>
    </Card>
  );
};

export default LineChartSection;
