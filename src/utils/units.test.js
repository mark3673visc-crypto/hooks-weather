import { dayName, formatPercent, formatTemperature } from './units';

test('converts °C to °F and keeps Celsius as the source of truth', () => {
  expect(formatTemperature(0, 'F')).toBe('32°F');
  expect(formatTemperature(10.1, 'C')).toBe('10°C');
  expect(formatTemperature(-40, 'F')).toBe('-40°F');
});
