'use client';

import { Button } from '@/components/ui/button';
import { toThaiDate } from '@/lib/date';
import { addDays, subDays } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';

type Props = {
  date: string;
  setDate: (value: any) => void;
  setNewDate?: (value: any) => void;
};

const CalendarDay = (props: Props) => {
  const { date, setDate, setNewDate } = props;
  const [currentDate, setCurrentDate] = useState(new Date());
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

  useEffect(() => {
    const newMonths = getDay(currentDate);
    setDate(newMonths);
    if (setNewDate) setNewDate(currentDate);
  }, [currentDate]);

  return (
    <div className="flex items-center justify-between w-52">
      <Button variant={'outline'} className="p-2 " size={'sm'} onClick={handlePrevDay}>
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <p className="text-sm w-full text-center">{date}</p>
      <Button variant={'outline'} className="p-2 " size={'sm'} onClick={handleNextDay}>
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
};

export default CalendarDay;
