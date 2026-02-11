export function getDateOfWeekday(refday: string, endDay?: boolean) {
  const days = {
    monday: 1,
    tuesday: 2,
    wednesday: 3,
    thursday: 4,
    friday: 5,
    saturday: 6,
    sunday: 0,
  };

  if (!days.hasOwnProperty(refday)) {
    throw new Error(refday + ' is not listed in ' + JSON.stringify(days));
  }

  const currDate = new Date();
  const currTimestamp = currDate.getTime();

  // @ts-ignore
  const triggerDay = days[refday];
  let dayMillDiff = 0;
  const dayInMill = 1000 * 60 * 60 * 24;

  // Add a day to dayMillDiff as long as the desired refday is not reached
  while (currDate.getDay() !== triggerDay) {
    dayMillDiff += dayInMill;
    currDate.setTime(currDate.getTime() + dayInMill);
  }

  const resultDate = new Date(currTimestamp + dayMillDiff);

  if (endDay) {
    resultDate.setHours(23, 59, 59, 999); // Set the time to just before midnight
  } else {
    resultDate.setHours(0, 0, 0, 0); // Set the time to midnight
  }

  return resultDate;
}

// export function getDateOfWeekday(refday: string) {
//   var days = {
//     monday: 1,
//     tuesday: 2,
//     wednesday: 3,
//     thursday: 4,
//     friday: 5,
//     saturday: 6,
//     sunday: 0,
//   };
//   if (!days.hasOwnProperty(refday))
//     throw new Error(refday + ' is not listed in ' + JSON.stringify(days));
//   var currDate = new Date();
//   var currTimestamp = currDate.getTime();

//   // @ts-ignore
//   var triggerDay = days[refday];
//   var dayMillDiff = 0;
//   var dayInMill = 1000 * 60 * 60 * 24;
//   // add a day to dayMillDiff as long as the desired refday (sunday for instance) is not reached
//   while (currDate.getDay() != triggerDay) {
//     dayMillDiff += dayInMill;
//     currDate = new Date(currDate.getTime() + dayInMill);
//   }
//   return new Date(currTimestamp + dayMillDiff);
// }
