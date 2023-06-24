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
