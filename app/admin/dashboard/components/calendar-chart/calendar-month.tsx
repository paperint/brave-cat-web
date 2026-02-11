'use client';

import { Button } from '@/components/ui/button';
import { toThaiMountly } from '@/lib/date';
import { request } from '@/lib/request';
import { addMonths, subMonths } from 'date-fns';
import dayjs from 'dayjs';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';

type Props = {
  setData: (value: any) => void;
  url: string;
};

const CalendarMonth = (props: Props) => {
  const { setData, url } = props;
  const [date, setDate] = useState<string>('');
  const [currentDate, setCurrentDate] = useState(new Date());
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  function getMonths(day: string | number | Date | any) {
    return toThaiMountly(day.toString());
  }

  const handlePrevMonth = () => {
    const newDate = subMonths(currentDate, 1);
    const getYear = newDate.getFullYear();
    if (year === getYear) {
      setCurrentDate(newDate);
    }
  };

  const handleNextMonth = () => {
    const newDate = addMonths(currentDate, 1);
    const getMonth = newDate.getMonth();
    const getYear = newDate.getFullYear();
    if (year === getYear && getMonth <= month) {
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
    const newMonths = getMonths(currentDate);

    requestData(currentDate);

    setDate(newMonths);
  }, [currentDate]);

  return (
    <div className="flex gap-4 items-center justify-between w-52">
      <Button variant={'outline'} className="p-2" size={'sm'} onClick={handlePrevMonth}>
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <p className="text-sm">{date}</p>
      <Button variant={'outline'} className="p-2" size={'sm'} onClick={handleNextMonth}>
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
};

export default CalendarMonth;
