const isDate = (date: any) => {
  if (Object.prototype.toString.call(date) === '[object Date]') {
    // it is a date
    if (isNaN(date)) {
      // d.getTime() or d.valueOf() will also work
      // date object is not valid
      return false;
    } else {
      // date object is valid
      return true;
    }
  } else {
    // not a date object
    return false;
  }
};

export const toThaiDate = (strDate: string) => {
  const date = new Date(strDate);
  if (isDate(date)) {
    return date.toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }
  return '';
};

export const toShortThaiDate = (strDate: string) => {
  const date = new Date(strDate);
  if (isDate(date)) {
    return date.toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }
  return '';
};

export const toShortThaiDateAndTime = (strDate: string) => {
  const date = new Date(strDate);
  if (isDate(date)) {
    return date.toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
    });
  }
  return '';
};

export const toThaiMountly = (strDate: string) => {
  const date = new Date(strDate);

  if (isDate(date)) {
    return date.toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'long',
    });
  }
  return '';
};

export const toThaiDateTime = (strDate: string) => {
  const date = new Date(strDate);

  if (isDate(date)) {
    return date.toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
    });
  }
  return '';
};

export const toThaiDateTimeFields = (strDate: string) => {
  const date = new Date(strDate);

  if (isDate(date)) {
    return {
      date: date.toLocaleDateString('th-TH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      time: date.toLocaleTimeString('th-TH', {
        hour: 'numeric',
        minute: 'numeric',
      }),
    };
  }
  return {
    date: '',
    time: '',
  };
};

export const toGlobalDate = (strDate: string | undefined) => {
  if (!strDate) {
    return;
  }

  const date = new Date(strDate);
  if (isDate(date)) {
    return date.toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }
  return '';
};
