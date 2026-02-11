'use client';

import { URL_USER_ONLINE } from '@/constant/url';
import { request } from '@/lib/request';
import { useEffect, useState } from 'react';

const OnlineSection = () => {
  const [data, setData] = useState<number | null>(null);

  useEffect(() => {
    const requestData = async () => {
      const res = await request(URL_USER_ONLINE);
      if (res?.success && res) {
        setData(res.data.online);
      } else {
        setData(null);
      }
    };
    requestData();
  }, []);

  return (
    <div className=" flex justify-center items-center gap-1">
      <p className="font-medium text-green-500 text-xs mr-2">กำลังเล่น</p>
      <div className="relative size-6 flex items-center justify-center">
        <span className=" icon-[mdi--person] w-full h-full text-green-500 text-lg"></span>
        <div className="absolute rounded-full size-2 bg-green-900 animate-ping top-1 -translate-y-1/2"></div>
      </div>
      <span className="  font-medium text-green-500 text-lg">{data}</span>
    </div>
  );
};

export default OnlineSection;
