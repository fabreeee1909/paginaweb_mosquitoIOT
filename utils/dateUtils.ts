/**
 * Checks if a given Unix timestamp (in seconds) corresponds to the current day.
 * @param timestamp The Unix timestamp in seconds.
 * @returns True if the timestamp is for today, false otherwise.
 * @deprecated Use isWithinLast24Hours for more robust statistics.
 */
export const isToday = (timestamp: number): boolean => {
  const date = new Date(timestamp * 1000);
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

/**
 * Checks if a given Unix timestamp (in seconds) is within the last 24 hours.
 * @param timestamp The Unix timestamp in seconds.
 * @returns True if the timestamp is within the last 24 hours, false otherwise.
 */
export const isWithinLast24Hours = (timestamp: number): boolean => {
  const date = new Date(timestamp * 1000);
  const now = new Date();
  const twentyFourHoursAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  return date > twentyFourHoursAgo;
};


/**
 * Formats a Unix timestamp (in seconds) into a localized time string (HH:MM:SS).
 * @param timestamp The Unix timestamp in seconds.
 * @returns A formatted time string.
 */
export const formatTime = (timestamp: number): string => {
    if(!timestamp) return '...';
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
}