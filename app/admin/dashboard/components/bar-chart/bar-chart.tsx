'use client';

import ReactEcharts from 'echarts-for-react';
import { useEffect, useState } from 'react';
import { createBarChartConfig } from '../chart-config';

type Props = {
  data: any;
};

const BarChart = (props: Props) => {
  const { data } = props;
  const [option, setOption] = useState<any>(null);

  useEffect(() => {
    const options = createBarChartConfig(data);
    setOption(options);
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

export default BarChart;
