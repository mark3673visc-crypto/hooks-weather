import { dayName, formatPercent, formatTemperature } from './units';

test('converts °C to °F and keeps Celsius as the source of truth', () => {
  expect(formatTemperature(0, 'F')).toBe('32°F');
  expect(formatTemperature(10.1, 'C')).toBe('10°C');
  expect(formatTemperature(-40, 'F')).toBe('-40°F');
});

test('missing measurements are safe to display', () => {
  expect(formatTemperature(null)).toBe('—');
  expect(formatTemperature(undefined)).toBe('—');
  expect(formatPercent(undefined)).toBe('—');
  expect(formatPercent(54.6)).toBe('55%');
});

test('formats local weekdays and rejects invalid dates', () => {
  expect(dayName('2020-12-09', 'en-US')).toBe('Wed');
  expect(dayName('bad')).toBe('—');
});
