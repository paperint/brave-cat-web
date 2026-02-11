export const toNumberFormat = (data: number | undefined) => {
  if (data && data > 0) {
    return new Intl.NumberFormat('th-TH').format(data);
  } else if (data == 0) {
    return '0';
  } else {
    return '0';
  }
};

export const toNumberDecimalFormat = (data: number | undefined, fractionDigits?: number) => {
  if (data && data > 0) {
    return new Intl.NumberFormat('th-TH', {
      maximumFractionDigits: fractionDigits ? fractionDigits : 2,
    }).format(data);
  } else if (data == 0) {
    return '0.00';
  } else {
    return '0';
  }
};

export const toPercentFormat = (current: number, prev: number) => {
  if (prev === 0) {
    prev = 1;
  }

  const difference = current - prev;
  const percentageChange = (difference / prev) * 100;
  return percentageChange.toFixed(2);
};
