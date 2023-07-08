/** Format Celsius data in the selected display unit, without a new API call. */
export function formatTemperature(celsius, unit = 'C') {
  if (!Number.isFinite(celsius)) return '—';
  const safeUnit = unit === 'F' ? 'F' : 'C';
  const value = safeUnit === 'F' ? (celsius * 9) / 5 + 32 : celsius;
  return `${Math.round(value)}°${safeUnit}`;
}

export function formatPercent(value) {
  if (!Number.isFinite(value)) return '—';
  return `${Math.round(value)}%`;
}

export function dayName(isoDate, locale = undefined) {
  if (typeof isoDate !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return '—';
  // Noon local time avoids an unwanted day shift from UTC-midnight parsing.
  const day = new Date(`${isoDate}T12:00:00`);
  return Number.isNaN(day.getTime()) ? '—' : day.toLocaleDateString(locale, { weekday: 'short' });
}
