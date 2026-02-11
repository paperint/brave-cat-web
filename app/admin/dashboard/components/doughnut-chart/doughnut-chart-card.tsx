'use client';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { request } from '@/lib/request';
import { useEffect, useState } from 'react';
import { generateDoughnutChartDataRedeem } from '../mockup-data';
import DoughnutChart from './doughnut-chart';

type Props = {
  title: string;
  chartName: string;
  url: string;
};

const DoughnutChartCard = (props: Props) => {
  const { title, chartName, url } = props;
  const [loading, setLoading] = useState<boolean>(false);
  const [dataArray, setDataArray] = useState<any>(null);
  const [data, setData] = useState<any>(null);

  const requestDoughnutData = async () => {
    try {
      setLoading(true);
      const res = await request(url);
      if (res && res.success) {
        setDataArray(res?.data?.total);
      }
    } catch (error) {
      console.log(`error ${url}: `, error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    requestDoughnutData();
  }, [url]);

  useEffect(() => {
    if (dataArray) {
      const options = generateDoughnutChartDataRedeem(chartName, dataArray);
      setData(options);
    }
  }, [dataArray]);

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between px-6 py-2">
        <h4 className="font-bold">{title}</h4>
      </CardHeader>
      <CardContent>
        {loading ? (
          <span className="icon-[line-md--loading-twotone-loop] h-full w-full p-24 text-yellow-500"></span>
        ) : (
          <div className="relative w-full h-60">{data && <DoughnutChart data={data} />}</div>
        )}
      </CardContent>
    </Card>
  );
};

export default DoughnutChartCard;
