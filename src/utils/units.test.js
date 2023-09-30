import { dayName, formatPercent, formatTemperature } from './units';
import { rememberCity, sanitizeRecentCities } from './recentCities';
import { describeWeather } from './weatherCodes';

const city = (id, name = `City ${id}`) => ({ id, name, latitude: 10, longitude: 20, country: 'Testland' });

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

test('keeps five distinct and valid recent searches', () => {
  const input = [city(1), city(2), city(3), city(4), city(5), city(6), city(1), { id: 7 }];
  expect(sanitizeRecentCities(input).map((c) => c.id)).toEqual([1, 2, 3, 4, 5]);
  expect(sanitizeRecentCities('garbage')).toEqual([]);
});

test('moves selected city to the front without duplicates', () => {
  const updated = rememberCity([city(1), city(2), city(3)], city(2));
  expect(updated.map((c) => c.id)).toEqual([2, 1, 3]);
});

test('WMO weather code lookups have a safe fallback', () => {
  expect(describeWeather(0).label).toBe('Clear sky');
  expect(describeWeather(-999).label).toBe('Unknown');
});
