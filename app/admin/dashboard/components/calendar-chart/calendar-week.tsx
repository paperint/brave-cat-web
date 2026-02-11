'use client';

import { Button } from '@/components/ui/button';
import { toThaiDateTimeFields } from '@/lib/date';
import { request } from '@/lib/request';
import { addWeeks, endOfWeek, startOfWeek, subWeeks } from 'date-fns';
import dayjs from 'dayjs';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';

type Props = {
  setData: (value: any) => void;
  url: string;
};

const CalendarWeek = (props: Props) => {
  const { setData, url } = props;

  const [date, setDate] = useState<any>({
    from: '',
    to: '',
  });
  const [currentDate, setCurrentDate] = useState(new Date());
  const today = new Date();
  const year = today.getFullYear();

  function getWeekRange(date: string | number | Date) {
    const startWeek = startOfWeek(new Date(date), { weekStartsOn: 1 });
    const endWeek = endOfWeek(new Date(date), { weekStartsOn: 1 });

    return {
      from: toThaiDateTimeFields(startWeek.toString()).date,
      to: toThaiDateTimeFields(endWeek.toString()).date,
      startWeek,
      endWeek,
    };
  }

  const requestData = async (date: any) => {
    try {
      setData(null);
      const res = await request(url, {
        start: dayjs(date.startWeek).format('YYYY-MM-DD'),
        end: dayjs(date.endWeek).format('YYYY-MM-DD'),
      });
      if (res && res.success) {
        setData(res.data);
      } else {
        console.log('res false message: ', res.message);
      }
    } catch (error) {
      console.log('error: ', error);
    }
  };

  useEffect(() => {
    const weekRange = getWeekRange(currentDate);
    setDate(weekRange);
    requestData(weekRange);
  }, [currentDate]);

  const handlePrevWeek = () => {
    const newDate = subWeeks(currentDate, 1);
    const getYear = newDate.getFullYear();
    if (year === getYear) {
      setCurrentDate(newDate);
    }
  };

  const handleNextWeek = () => {
    const newDate = addWeeks(currentDate, 1);
    const getYear = newDate.getFullYear();
    if (year === getYear && newDate <= today) {
      setCurrentDate(newDate);
    }
  };

  return (
    <div className="flex items-center justify-between w-[350px]">
      <Button variant={'outline'} className="p-2 " size={'sm'} onClick={handlePrevWeek}>
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <p className="text-sm w-full text-center">{`${date.from} - ${date?.to}`}</p>
      <Button variant={'outline'} className="p-2 " size={'sm'} onClick={handleNextWeek}>
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
};

export default CalendarWeek;
