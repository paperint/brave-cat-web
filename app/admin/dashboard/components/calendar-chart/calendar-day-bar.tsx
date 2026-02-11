'use client';

import { Button } from '@/components/ui/button';
import { toThaiDate } from '@/lib/date';
import { request } from '@/lib/request';
import { addDays, subDays } from 'date-fns';
import dayjs from 'dayjs';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';

type Props = {
  setData: (value: any) => void;
  url: string;
};

const CalendarDayBar = (props: Props) => {
  const { setData, url } = props;
  const [currentDate, setCurrentDate] = useState(new Date());
  const [date, setDate] = useState<string>('');
  const today = new Date();
  const year = today.getFullYear();

  function getDay(day: string | number | Date) {
    return toThaiDate(day.toString());
  }

  const handlePrevDay = () => {
    const newDate = subDays(currentDate, 1);
    const getYear = newDate.getFullYear();
    if (year === getYear) {
      setCurrentDate(newDate);
    }
  };

  const handleNextDay = () => {
    const newDate = addDays(currentDate, 1);
    const getYear = newDate.getFullYear();
    if (year === getYear && newDate <= today) {
      setCurrentDate(newDate);
    }
  };

  const requestData = async (date: Date) => {
    try {
      setData(null);
      const res = await request(url, { date: dayjs(date).format('YYYY-MM-DD') });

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
    const newDay = getDay(currentDate);
    requestData(currentDate);
    setDate(newDay);
  }, [currentDate]);

  return (
    <div className="flex items-center justify-between w-56">
      <Button variant={'outline'} className="p-2 " size={'sm'} onClick={handlePrevDay}>
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <p className="text-sm text-center w-full">{date}</p>
      <Button variant={'outline'} className="p-2 " size={'sm'} onClick={handleNextDay}>
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
};

export default CalendarDayBar;
