import { getForecast, isValidCity, searchCities } from './openMeteo';

const originalFetch = global.fetch;
afterEach(() => { global.fetch = originalFetch; });

function stubFetch(body, { status = 200, ok = status >= 200 && status < 300 } = {}) {
  let requested;
  global.fetch = async (url, options) => {
    requested = { url: new URL(url), options };
    return { ok, status, json: async () => body };
  };
  return () => requested;
}

const city = { id: 1701668, name: 'Manila', country: 'Philippines', admin1: 'Metro Manila', latitude: 14.6, longitude: 120.98 };
const forecastFixture = {
  current: { time: '2020-12-09T07:00', temperature_2m: 29.5, relative_humidity_2m: 82, apparent_temperature: 33.2, weather_code: 2, wind_speed_10m: 9, is_day: 1 },
  daily: { time: ['2020-12-09', '2020-12-10'], temperature_2m_min: [24, 23], temperature_2m_max: [31, 32], weather_code: [2, 61], precipitation_probability_max: [20, 70] },
  timezone: 'Asia/Manila',
};

test('rejects malformed cities and accepts valid geocoding results', () => {
  expect(isValidCity(city)).toBe(true);
  expect(isValidCity({ ...city, latitude: 400 })).toBe(false);
  expect(isValidCity({ ...city, id: '1701668' })).toBe(false);
});

test('avoids remote search when query is too short', async () => {
  global.fetch = () => { throw Error('should not fetch'); };
  expect(await searchCities(' M ')).toEqual([]);
});
