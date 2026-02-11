'use client';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { request } from '@/lib/request';
import { useEffect, useState } from 'react';
import DoughnutChart from './doughnut-chart';

type Props = {
  title: string;
  chartName: string;
  url: string;
};

const DoughnutChartSection = (props: Props) => {
  const { title, chartName, url } = props;
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const requestData = async () => {
    try {
      setLoading(true);
      setData(null);
      const res = await request(url);

      if (res && res.success) {
        setData({ name: chartName, data: res.data });
      } else {
        console.log('error message: ', res.message);
      }
    } catch (error) {
      console.log(`Error fetching data for ${chartName}:`, error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    requestData();
  }, []);

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between px-12 py-2">
        <h4 className="font-bold">{title}</h4>
      </CardHeader>
      <CardContent>
        <div className="relative w-full h-60">{data && <DoughnutChart data={data} />}</div>
      </CardContent>
    </Card>
  );
};

export default DoughnutChartSection;
