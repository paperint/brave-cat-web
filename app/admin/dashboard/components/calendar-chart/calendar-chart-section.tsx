"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { request } from "@/lib/request";
import { useEffect, useState } from "react";
import CalendarChart from "./calendar-chart";

type Props = {
  title: string;
  url?: string;
};

const CalendarChartSection = (props: Props) => {
  const { title, url } = props;
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const requestData = async () => {
    try {
      setLoading(true);
      const res = await request(url ?? "");
      if (res && res.success) {
        setData(res.data);
      } else {
        console.log("res message: ", res.message);
      }
    } catch (error) {
      console.log("error: ", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    requestData();
  }, []);
  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between px-6 py-2">
        <h4 className="font-bold">{title}</h4>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="mx-auto size-64">
            <span className="icon-[line-md--loading-twotone-loop] h-full w-full text-yellow-500"></span>
          </div>
        ) : (
          <div className="relative h-[580px] w-full">
            {data && <CalendarChart data={data} real={url ? true : false} />}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default CalendarChartSection;
