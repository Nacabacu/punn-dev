/**
 * Dates are shown in the author's timezone so a post reads the same date in dev and on a UTC build.
 */
const TIME_ZONE = 'Asia/Bangkok';

const parts = (dateString: string) => {
  const formatted = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIME_ZONE,
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).formatToParts(new Date(dateString));
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    formatted.find((part) => part.type === type)?.value ?? '';
  return { day: get('day'), month: get('month'), year: get('year') };
};

/** "11 Jun 2024" */
export const formatDate = (dateString: string): string => {
  const { day, month, year } = parts(dateString);
  return `${day} ${month} ${year}`;
};

/** "11 Jun", for lists already grouped by year. */
export const formatDayMonth = (dateString: string): string => {
  const { day, month } = parts(dateString);
  return `${day} ${month}`;
};

/** The year in the author's timezone, for grouping. */
export const yearOf = (dateString: string): number => Number(parts(dateString).year);
