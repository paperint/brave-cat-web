import { faker } from '@faker-js/faker';
import { eachDayOfInterval, endOfMonth, format, startOfMonth } from 'date-fns';

export const lineChartData = {
  xAxisLabels: Array.from({ length: 24 }, (_, index) => index),
  data: [
    {
      label: 'Android',
      value: Array.from({ length: 24 }, (_, index) => faker.number.int({ min: 0, max: 1000 })),
    },
    {
      label: 'iOS',
      value: Array.from({ length: 24 }, (_, index) => faker.number.int({ min: 0, max: 1000 })),
    },
    {
      label: 'Web',
      value: Array.from({ length: 24 }, (_, index) => faker.number.int({ min: 0, max: 1000 })),
    },
  ],
};

export const barChartWeeklyData = (startWeek: Date, endWeek: Date) => {
  const daysOfWeek = eachDayOfInterval({
    start: startWeek,
    end: endWeek,
  });

  const weekdays = daysOfWeek.map((day) => format(day, 'd MMM'));

  const data = [
    {
      label: 'น้อยกว่า 10 นาที',
      value: Array.from(
        { length: weekdays.length },
        () => Math.floor(Math.random() * (300 - 50 + 1)) + 50
      ),
    },
    {
      label: '10 นาที - 30 นาที',
      value: Array.from(
        { length: weekdays.length },
        () => Math.floor(Math.random() * (300 - 50 + 1)) + 50
      ),
    },
    {
      label: '30 นาที - 60 นาที',
      value: Array.from(
        { length: weekdays.length },
        () => Math.floor(Math.random() * (300 - 50 + 1)) + 50
      ),
    },
    {
      label: 'มากกว่า 60 นาที',
      value: Array.from(
        { length: weekdays.length },
        () => Math.floor(Math.random() * (300 - 50 + 1)) + 50
      ),
    },
  ];
  const xAxisLabels = weekdays;

  return { data, xAxisLabels };
};

export const generateDataForMonth = (date: Date) => {
  const generateRandomValues = (numWeeks: number) =>
    Array.from({ length: numWeeks }, () => faker.number.int({ min: 0, max: 10000 }));

  const start = startOfMonth(date);
  const end = endOfMonth(date);

  const months = eachDayOfInterval({ start, end });

  const xAxisLabels: string[] = [];

  for (let i = 0; i < months.length; i += 7) {
    const startLabel = format(months[i], 'd MMM');
    const endIndex = i + 6 < months.length ? i + 6 : months.length - 1;
    const endLabel = format(months[endIndex], 'd MMM');
    xAxisLabels.push(`${startLabel} - ${endLabel}`);
  }

  const numWeeks = xAxisLabels.length;
  const data = [
    {
      label: 'น้อยกว่า 10 นาที',
      value: generateRandomValues(numWeeks),
    },
    {
      label: '10 นาที - 30 นาที',
      value: generateRandomValues(numWeeks),
    },
    {
      label: '30 นาที - 60 นาที',
      value: generateRandomValues(numWeeks),
    },
    {
      label: 'มากกว่า 60 นาที',
      value: generateRandomValues(numWeeks),
    },
  ];

  return {
    data,
    xAxisLabels,
  };
};

export const generateDataForDay = (date: Date) => {
  const data = [
    {
      label: 'น้อยกว่า 10 นาที',
      value: [faker.number.int({ min: 0, max: 1000 })],
    },
    {
      label: '10 นาที - 30 นาที',
      value: [faker.number.int({ min: 0, max: 1000 })],
    },
    {
      label: '30 นาที - 60 นาที',
      value: [faker.number.int({ min: 0, max: 1000 })],
    },
    {
      label: 'มากกว่า 60 นาที',
      value: [faker.number.int({ min: 0, max: 1000 })],
    },
  ];

  const xAxisLabels = [format(date, 'd MMM')];

  return {
    data,
    xAxisLabels,
  };
};

export const generateViewingForMonth = (date: Date) => {
  const generateRandomValues = (numWeeks: number) =>
    Array.from({ length: numWeeks }, () => faker.number.int({ min: 0, max: 10000 }));

  const start = startOfMonth(date);
  const end = endOfMonth(date);

  const months = eachDayOfInterval({ start, end });

  const xAxisLabels: string[] = [];

  for (let i = 0; i < months.length; i += 7) {
    const startLabel = format(months[i], 'd MMM');
    const endIndex = i + 6 < months.length ? i + 6 : months.length - 1;
    const endLabel = format(months[endIndex], 'd MMM');
    xAxisLabels.push(`${startLabel} - ${endLabel}`);
  }

  const numWeeks = xAxisLabels.length;
  const data = [
    {
      label: 'Ad 1',
      value: generateRandomValues(numWeeks),
    },
    {
      label: 'Ad 2',
      value: generateRandomValues(numWeeks),
    },
    {
      label: 'Ad 3',
      value: generateRandomValues(numWeeks),
    },
    {
      label: 'Ad 4',
      value: generateRandomValues(numWeeks),
    },
  ];

  return {
    data,
    xAxisLabels,
  };
};

export const barChartWeeklyViewing = (startWeek: Date, endWeek: Date) => {
  const daysOfWeek = eachDayOfInterval({
    start: startWeek,
    end: endWeek,
  });

  const weekdays = daysOfWeek.map((day) => format(day, 'd MMM'));

  const data = [
    {
      label: 'Ad 1',
      value: Array.from(
        { length: weekdays.length },
        () => Math.floor(Math.random() * (300 - 50 + 1)) + 50
      ),
    },
    {
      label: 'Ad 2',
      value: Array.from(
        { length: weekdays.length },
        () => Math.floor(Math.random() * (300 - 50 + 1)) + 50
      ),
    },
    {
      label: 'Ad 3',
      value: Array.from(
        { length: weekdays.length },
        () => Math.floor(Math.random() * (300 - 50 + 1)) + 50
      ),
    },
    {
      label: 'Ad 4',
      value: Array.from(
        { length: weekdays.length },
        () => Math.floor(Math.random() * (300 - 50 + 1)) + 50
      ),
    },
  ];
  const xAxisLabels = weekdays;

  return { data, xAxisLabels };
};

export const generateViewingForDay = (date: Date) => {
  const data = [
    {
      label: 'Ad 1',
      value: [faker.number.int({ min: 0, max: 1000 })],
    },
    {
      label: 'Ad 2',
      value: [faker.number.int({ min: 0, max: 1000 })],
    },
    {
      label: 'Ad 3',
      value: [faker.number.int({ min: 0, max: 1000 })],
    },
    {
      label: 'Ad 4',
      value: [faker.number.int({ min: 0, max: 1000 })],
    },
  ];

  const xAxisLabels = [format(date, 'd MMM')];

  return {
    data,
    xAxisLabels,
  };
};

export const generateDataForLinear = (dataArray: string[]) => {
  return {
    xAxisLabels: Array.from({ length: 24 }, (_, index) => index),
    data: dataArray.map((item) => ({
      label: item,
      value: Array.from({ length: 24 }, () => faker.number.int({ min: 0, max: 1000 })),
    })),
  };
};

export const doughnutChartData = {
  name: 'Device',
  data: [
    {
      label: 'Android',
      value: faker.number.int({ min: 0, max: 10000 }),
    },
    {
      label: 'iOS',
      value: faker.number.int({ min: 0, max: 10000 }),
    },
    {
      label: 'Web',
      value: faker.number.int({ min: 0, max: 10000 }),
    },
  ],
};

export const generateDoughnutChartData = (name: string, label: string[]) => {
  return {
    name,
    data: label.map((item) => ({
      label: item,
      value: faker.number.int({ min: 0, max: 10000 }),
    })),
  };
};

export const generateDoughnutChartDataRedeem = (name: string, setData: any) => {
  return {
    name,
    data: setData?.map((item: any) => ({
      label: item.label,
      value: item.value,
    })),
  };
};

export const generateDataForLinearRedeem = (dataArray: any) => {
  return {
    xAxisLabels: Array.from({ length: 24 }, (_, index) => index),
    data: dataArray.map((item: any) => ({
      label: item.device,
      value: item.value,
    })),
  };
};
