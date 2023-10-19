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

test('encodes search parameters and filters broken geocoding results', async () => {
  const getRequest = stubFetch({ results: [city, { ...city, id: null }, { ...city, id: 3, latitude: NaN }] });
  const controller = new AbortController();
  const results = await searchCities(' Manila & Philippines ', controller.signal);
  expect(results).toHaveLength(1);
  expect(results[0].name).toBe('Manila');
  expect(getRequest().url.searchParams.get('name')).toBe('Manila & Philippines');
  expect(getRequest().options.signal).toBe(controller.signal);
});

test('accepts empty geocoding responses', async () => {
  stubFetch({});
  expect(await searchCities('unknown')).toEqual([]);
});

test('rejects malformed city search payloads', async () => {
  stubFetch({ results: 'invalid' });
  await expect(searchCities('Manila')).rejects.toThrow(/unexpected data/);
});

test('normalises the current weather and daily forecast', async () => {
  const getRequest = stubFetch(forecastFixture);
  const data = await getForecast(14.6, 120.98);
  expect(data.current).toEqual({ temperature: 29.5, feelsLike: 33.2, humidity: 82, windSpeed: 9, weatherCode: 2, isDay: true });
  expect(data.daily[1].rainChance).toBe(70);
  expect(data.daily[0].date).toBe('2020-12-09');
  expect(data.timezone).toBe('Asia/Manila');
  expect(getRequest().url.searchParams.get('forecast_days')).toBe('7');
  expect(getRequest().url.searchParams.get('daily')).toContain('precipitation_probability_max');
});

test('rejects bad coordinates before fetching', async () => {
  global.fetch = () => { throw Error('should not fetch'); };
  await expect(getForecast(1000, 120)).rejects.toThrow(/invalid coordinates/);
});

test('detects incomplete response rather than crashing a component', async () => {
  stubFetch({ current: {}, daily: {} });
  await expect(getForecast(14, 121)).rejects.toThrow(/incomplete/);
});

test('handles API rate limiting', async () => {
  stubFetch({}, { status: 429 });
  await expect(getForecast(14, 121)).rejects.toThrow(/busy/);
});

test('handles invalid JSON', async () => {
  global.fetch = async () => ({ ok: true, status: 200, json: () => { throw SyntaxError('Bad JSON'); } });
  await expect(searchCities('Manila')).rejects.toThrow(/unreadable/);
});

test('passes through cancellation', async () => {
  global.fetch = async () => { const e = new Error('aborted'); e.name = 'AbortError'; throw e; };
  await expect(searchCities('Manila')).rejects.toMatchObject({ name: 'AbortError' });
});

test('explains network failure to the user', async () => {
  global.fetch = async () => { throw new TypeError('network unreachable'); };
  await expect(getForecast(14, 121)).rejects.toThrow(/connection/);
});
