'use client';

import ReactEcharts from 'echarts-for-react';
import { useEffect, useState } from 'react';
import { createDoughnutChartConfig } from '../chart-config';

type Props = {
  data: any;
};

const DoughnutChart = (props: Props) => {
  const { data } = props;
  const [option, setOption] = useState<any>(null);

  useEffect(() => {
    const options = createDoughnutChartConfig(data);
    setOption(options);
  }, [data]);
  return (
    <>
      {option && (
        <ReactEcharts
          option={option}
          style={{ height: '100%', display: 'block', position: 'absolute', width: '100%' }}
        />
      )}
    </>
  );
};

export default DoughnutChart;
