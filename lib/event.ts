import dayjs from "dayjs";
import isBetween from "dayjs/plugin/isBetween";

dayjs.extend(isBetween);

export const getEvent = () => {
  const isBetween = dayjs().isBetween(
    "2024-10-01 00:00:00",
    dayjs("2024-12-10 23:59:00"),
    "second",
  );

  if (isBetween) {
    return "lazyyycat";
  } else {
    return "common";
  }
};
