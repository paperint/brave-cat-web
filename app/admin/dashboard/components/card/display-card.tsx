'use client';

import { Card } from '@/components/ui/card';
import { toNumberFormat } from '@/lib/number';
import { request } from '@/lib/request';
import { cn } from '@/lib/utils';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

type Props = {
  title: string;
  icon: React.ReactNode;
  className?: string;
  url: string;
};

type DataType = {
  total: number;
  change: number;
};

const DisplayCard = (props: Props) => {
  const { title, icon, className, url } = props;
  const [data, setData] = useState<DataType | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const requestData = async () => {
    try {
      setLoading(true);
      const res = await request(url);

      if (res && res.success) {
        setData(res.data);
      }
    } catch (error) {
      console.log(`error ${url}: `, error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    requestData();
  }, []);

  return (
    <Card className={cn('relative w-full min-h-40', className)}>
      {loading ? (
        <span className="icon-[line-md--loading-twotone-loop] h-full w-full  text-yellow-500"></span>
      ) : (
        <>
          <div className="flex flex-col items-start justify-start h-full p-4 gap-4">
            <p className="text-md font-bold">{title}</p>
            <h4 className="font-bold text-3xl text-orange-500">{toNumberFormat(data?.total)}</h4>
            {data && (
              <div className="inline-flex gap-2 items-center">
                {data?.change === 0 && <p className="">{data?.change}%</p>}
                {data?.change < 0 && (
                  <p className="text-red-500 inline-flex items-end h-full">
                    {data?.change}% <ArrowDown className="w-5 h-5 pb-1" />
                  </p>
                )}
                {data?.change > 0 && (
                  <p className="text-green-500 inline-flex items-end h-full">
                    +{data?.change}% <ArrowUp className="w-5 h-5 pb-1" />
                  </p>
                )}
                <p className="text-xs text-slate-400">จากเดือนที่แล้ว</p>
              </div>
            )}
          </div>
          <div className="bg-orange-500 w-12 h-12 rounded-full flex items-center justify-center p-3 absolute top-5 right-5">
            {/* <UserRound className="w-full h-full text-white" /> */}
            {icon}
          </div>
        </>
      )}
    </Card>
  );
};

export default DisplayCard;
