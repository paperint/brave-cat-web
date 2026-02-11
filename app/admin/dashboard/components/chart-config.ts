import { toThaiDate } from "@/lib/date";
import dayjs from "dayjs";
import "dayjs/locale/th";
import * as echarts from "echarts";

let app: any = {};

type DataProps = {
  label: string;
  value: number[];
};

interface IPropsBarChartConfig {
  data: DataProps[];
  xAxisLabels: string[];
}

interface IPropsLineChartConfig {
  data: DataProps[];
  xAxisLabels: string[];
}

interface IPropsDoughnutChartConfig {
  name: string;
  data: DataProps[];
}

interface IPropsCalendarHeatmapChartConfig {
  data: IDataCalendar[];
  max: number;
  min: number;
}

interface IDataCalendar {
  year: number;
  value: number[];
}

export const createBarChartConfig = (props: IPropsBarChartConfig) => {
  const { data, xAxisLabels } = props;

  const posList = [
    "left",
    "right",
    "top",
    "bottom",
    "inside",
    "insideTop",
    "insideLeft",
    "insideRight",
    "insideBottom",
    "insideTopLeft",
    "insideTopRight",
    "insideBottomLeft",
    "insideBottomRight",
  ] as const;

  app.configParameters = {
    rotate: {
      min: -90,
      max: 90,
    },
    align: {
      options: {
        left: "left",
        center: "center",
        right: "right",
      },
    },
    verticalAlign: {
      options: {
        top: "top",
        middle: "middle",
        bottom: "bottom",
      },
    },
    position: {
      options: posList.reduce(
        (map, pos) => {
          map[pos] = pos;
          return map;
        },
        {} as Record<string, string>,
      ),
    },
    distance: {
      min: 0,
      max: 100,
    },
  };

  app.config = {
    rotate: 90,
    align: "left",
    verticalAlign: "middle",
    position: "insideBottom",
    distance: 15,
  };

  type BarLabelOption = NonNullable<echarts.BarSeriesOption["label"]>;

  const labelOption: BarLabelOption = {
    show: true,
    position: app.config.position as BarLabelOption["position"],
    distance: app.config.distance as BarLabelOption["distance"],
    align: app.config.align as BarLabelOption["align"],
    verticalAlign: app.config.verticalAlign as BarLabelOption["verticalAlign"],
    rotate: app.config.rotate as BarLabelOption["rotate"],
    formatter: "{c}  {name|{a}}",
    fontSize: 12,
    rich: {
      name: {
        fontSize: 10,
      },
    },
  };

  const option = {
    textStyle: {
      fontFamily: "Tiny5",
    },
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
      },
    },
    legend: {
      data: data.map((d) => d.label),
    },
    toolbox: {
      show: true,
      orient: "vertical",
      left: "right",
      top: "center",
      feature: {
        mark: { show: true },
        dataView: {
          show: true,
          readOnly: false,
          optionToContent: function (opt: any) {
            let axisData = opt.xAxis[0].data;
            let series = opt.series;
            let table =
              '<table style="width:100%;text-align:center"><tbody><tr style="font-weight:700;font-size:14px;">' +
              "<td>Time</td>" +
              "<td>" +
              series[0].name +
              "</td>" +
              "<td>" +
              series[1].name +
              "</td>" +
              "<td>" +
              series[2].name +
              "</td>" +
              "<td>" +
              series[3].name +
              "</td>" +
              "</tr>";
            for (let i = 0, l = axisData.length; i < l; i++) {
              table +=
                '<tr style="font-size:14px;font-weight:400;">' +
                "<td>" +
                axisData[i] +
                "</td>" +
                "<td>" +
                series[0].data[i] +
                "</td>" +
                "<td>" +
                series[1].data[i] +
                "</td>" +
                "<td>" +
                series[2].data[i] +
                "</td>" +
                "<td>" +
                series[3].data[i] +
                "</td>" +
                "</tr>";
            }
            table += "</tbody></table>";
            return table;
          },
        },
        magicType: {
          show: true,
          type: ["line", "bar", "stack"],
          option: {
            line: { label: { show: false } },
            bar: { label: { show: false } },
            stack: { label: { show: false } },
          },
        },
        restore: { show: true },
        saveAsImage: { show: true },
      },
    },
    xAxis: [
      {
        type: "category",
        axisTick: { show: true },
        data: xAxisLabels,
      },
    ],
    yAxis: [
      {
        type: "value",
      },
    ],
    series: data.map((d) => ({
      name: d.label,
      type: "bar",
      // label: labelOption,
      barWidth: "10%",
      emphasis: {
        focus: "series",
      },
      data: d.value,
    })),
  };

  return option;
};

export const createLineChartConfig = (props: IPropsLineChartConfig) => {
  const { data, xAxisLabels } = props;
  const option = {
    tooltip: {
      trigger: "axis",
    },
    legend: {
      data: data.map((d) => d.label),
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    toolbox: {
      show: true,
      orient: "vertical",
      left: "right",
      top: "center",
      feature: {
        mark: { show: true },
        magicType: {
          show: true,
          type: ["line", "bar", "stack"],
          option: {
            line: { label: { show: false } },
            bar: { label: { show: false } },
            stack: { label: { show: false } },
          },
        },
        saveAsImage: { show: true },
      },
    },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: xAxisLabels,
    },
    yAxis: {
      type: "value",
    },
    series: data.map((d) => ({
      name: d.label,
      type: "line",
      smooth: true,
      data: d.value,
    })),
  };

  return option;
};

export const createDoughnutChartConfig = (props: IPropsDoughnutChartConfig) => {
  const { name, data } = props;

  const option = {
    tooltip: {
      trigger: "item",
    },
    legend: {
      top: "5%",
      left: "right",
      orient: "vertical",
    },
    series: [
      {
        name: name,
        type: "pie",
        radius: ["40%", "70%"],
        avoidLabelOverlap: false,
        padAngle: 5,
        itemStyle: {
          borderRadius: 10,
        },
        label: {
          show: true,
          position: "inside",
          formatter: "{d}%",
          color: "black",
          fontSize: 12,
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 20,
            fontWeight: "bold",
          },
        },
        labelLine: {
          show: false,
        },
        data: data.map((d) => ({ name: d.label, value: d.value })),
      },
    ],
  };
  return option;
};

export const createCalendarHeatmapChartConfig = (
  props: IPropsCalendarHeatmapChartConfig,
) => {
  function getVirtualData(year: string) {
    const date = +echarts.time.parse(year + "-01-01");
    const end = +echarts.time.parse(+year + 1 + "-01-01");
    const dayTime = 3600 * 24 * 1000;
    const data: [string, number][] = [];
    for (let time = date; time < end; time += dayTime) {
      data.push([
        echarts.time.format(time, "{yyyy}-{MM}-{dd}", false),
        Math.floor(Math.random() * 1000),
      ]);
    }
    return data;
  }

  const option = {
    tooltip: {
      position: "top",
      formatter: function (p: any) {
        const format = toThaiDate(p.data[0]);
        return format + ": " + p.data[1];
      },
    },
    visualMap: {
      min: 0,
      max: 1000,
      calculable: true,
      orient: "horizontal",
      right: "right",
      top: "-10px",
      text: ["High", "Low"],
      inRange: {
        color: [
          "#fff3e0",
          "#ffe0b2",
          "#ffcc80",
          "#ffb74d",
          "#ffa726",
          "#ff9800",
          "#fb8c00",
          "#f57c00",
          "#ef6c00",
          "#e65100",
        ],
      },
    },

    calendar: [
      {
        range: "2024",
        cellSize: ["auto", 20],
      },
      {
        top: 240,
        range: "2023",
        cellSize: ["auto", 20],
      },
    ],

    series: [
      {
        type: "heatmap",
        coordinateSystem: "calendar",
        calendarIndex: 0,
        data: getVirtualData("2024"),
      },
      {
        type: "heatmap",
        coordinateSystem: "calendar",
        calendarIndex: 1,
        data: getVirtualData("2023"),
      },
    ],
  };

  return option;
};

export const createCalendarHeatmapChartConfig2 = (
  data: IPropsCalendarHeatmapChartConfig,
) => {
  function getVirtualData(year: string, value: number[]) {
    const date = +echarts.time.parse(`${year}-01-01`);
    const end = +echarts.time.parse(`${+year + 1}-01-01`);
    const dayTime = 3600 * 24 * 1000;
    const data: [string, number][] = [];
    let index = 0;

    for (let time = date; time < end; time += dayTime) {
      data.push([
        echarts.time.format(time, "{yyyy}-{MM}-{dd}", false),
        value[index],
      ]);
      index++;
    }

    return data;
  }

  function createHeatmapSeries(data: any) {
    return data.map((d: any, index: number) => ({
      type: "heatmap",
      coordinateSystem: "calendar",
      calendarIndex: index,
      data: getVirtualData(d.year.toString(), d.value),
    }));
  }

  const option = {
    tooltip: {
      position: "top",
      formatter: function (p: any) {
        const format = toThaiDate(p.data[0]);
        return `${format}: ${p.data[1]}`;
      },
    },
    visualMap: {
      min: data.min,
      max: data.max,
      calculable: true,
      orient: "horizontal",
      right: "right",
      top: "-10px",
      text: ["High", "Low"],
      inRange: {
        color: [
          "#fff3e0",
          "#ffe0b2",
          "#ffcc80",
          "#ffb74d",
          "#ffa726",
          "#ff9800",
          "#fb8c00",
          "#f57c00",
          "#ef6c00",
          "#e65100",
        ],
      },
    },
    calendar: data.data.map((item, index) => ({
      range: item.year.toString(),
      cellSize: ["auto", 20],
      top: index === 0 ? 60 : index === 1 ? 240 : 420,
      monthLabel: {
        formatter: function (value: any) {
          const thaiMonth = dayjs(`${value.yyyy}/${value.MM}`)
            .locale("th")
            .format("MMM");
          return thaiMonth;
        },
      },
      dayLabel: {
        nameMap: ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"],
      },
    })),
    series: createHeatmapSeries(data.data),
  };

  return option;
};
