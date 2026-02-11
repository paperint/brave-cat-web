'use client';

import ReactEcharts from 'echarts-for-react';
import { useEffect, useState } from 'react';
import {
  createCalendarHeatmapChartConfig,
  createCalendarHeatmapChartConfig2,
} from '../chart-config';

type Props = {
  data: any;
  real?: boolean;
};
const CalendarChart = (props: Props) => {
  const { data, real = false } = props;

  const [option, setOption] = useState<any>(null);

  useEffect(() => {
    if (data && real) {
      const options = createCalendarHeatmapChartConfig2(data);
      setOption(options);
    } else {
      const options = createCalendarHeatmapChartConfig(data);

      setOption(options);
    }
  }, [data]);

  return (
    <>
      {option && (
        <ReactEcharts
          option={option}
          style={{ height: '100%', display: 'block', position: 'absolute', width: '100%' }}
        />
      )}{' '}
    </>
  );
};

export default CalendarChart;
