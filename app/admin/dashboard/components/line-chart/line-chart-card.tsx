import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { request } from '@/lib/request';
import { useEffect, useState } from 'react';
import LineChart from './line-chart';

type Props = {
  title: string;
  url: string;
};

const LineChartCard = (props: Props) => {
  const { title, url } = props;
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState<boolean>(false);

  const requestData = async () => {
    try {
      setLoading(true);
      const res = await request(url);
      if (res && res.success) {
        setData(res.data);
      }
    } catch (error) {
      console.log('error: ', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    requestData();
  }, [url]);

  return (
    <Card className="w-full h-full">
      <CardHeader className="flex flex-row items-center justify-between px-6 py-4">
        <h4 className="font-bold">{title}</h4>
      </CardHeader>
      <CardContent className="h-full w-full">
        {loading ? (
          <div className="size-44 mx-auto">
            <span className="icon-[line-md--loading-twotone-loop] h-full w-full text-yellow-500"></span>
          </div>
        ) : (
          <div className="relative w-full h-52">{data && <LineChart data={data} />}</div>
        )}
      </CardContent>
    </Card>
  );
};

export default LineChartCard;
