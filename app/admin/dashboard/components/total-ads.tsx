'use client';

import { URL_TOTAL_ADS } from '@/constant/url';
import { request } from '@/lib/request';
import { useEffect, useState } from 'react';

const TotalAds = () => {
  const [data, setData] = useState<number | null>(null);

  useEffect(() => {
    const requestData = async () => {
      const res = await request(URL_TOTAL_ADS);
      if (res?.success && res) {
        setData(res.data.total);
      } else {
        setData(null);
      }
    };
    requestData();
  }, []);

  return (
    <div className=" flex justify-center items-center gap-1">
      <p className="font-bold text-green-500 text-xs mr-2">โฆษณาทั้งหมด</p>
      <span className="  font-medium text-green-500 text-sm">{data}</span>
    </div>
  );
};

export default TotalAds;
