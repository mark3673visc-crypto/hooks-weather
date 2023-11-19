/**
 * Small, dependency-free wrappers for Open-Meteo's geocoding and forecast APIs.
 * Both accept an AbortSignal so React effects can cancel obsolete requests.
 * The forecast response is normalised here, rather than in view components.
 * API reference: https://open-meteo.com/en/docs and /en/docs/geocoding-api
 */
const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

export function isValidCity(city) {
  return Boolean(
    city &&
      Number.isInteger(city.id) &&
      typeof city.name === 'string' &&
      city.name.trim().length > 0 &&
      Number.isFinite(city.latitude) &&
      Number.isFinite(city.longitude) &&
      Math.abs(city.latitude) <= 90 &&
      Math.abs(city.longitude) <= 180
  );
}

async function fetchJson(url, signal, operation) {
  let response;
  try {
    response = await fetch(url, { signal });
  } catch (error) {
    if (error?.name === 'AbortError') throw error;
    throw new Error(`Could not ${operation}. Check your connection and try again.`);
  }

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error('Weather service is busy. Please try again shortly.');
    }
    throw new Error(`Could not ${operation} (HTTP ${response.status}).`);
  }

  try {
    return await response.json();
  } catch {
    throw new Error('Weather service returned an unreadable response.');
  }
}

export async function searchCities(name, signal) {
  const query = String(name ?? '').trim();
  if (query.length < 2) return [];
  const url = new URL(GEOCODING_URL);
  url.searchParams.set('name', query);
  url.searchParams.set('count', '6');
  url.searchParams.set('language', 'en');
  const data = await fetchJson(url, signal, 'search for cities');

  if (data?.error) throw new Error(data.reason || 'City search is temporarily unavailable.');
  if (data?.results === undefined) return [];
  if (!Array.isArray(data.results)) throw new Error('City search returned unexpected data.');
  return data.results
    .filter(isValidCity)
    .map(({ id, name, country, admin1, latitude, longitude, timezone }) => ({
      id, name, country, admin1, latitude, longitude, timezone,
    }));
}

function assertValidWeather(data) {
  if (data?.error) throw new Error(data.reason || 'Forecast is temporarily unavailable.');
  const current = data?.current;
  const daily = data?.daily;
  const fields = ['time', 'temperature_2m_min', 'temperature_2m_max', 'weather_code'];
  if (
    !current ||
    !Number.isFinite(current.temperature_2m) ||
    !Number.isFinite(current.weather_code) ||
    !daily ||
    !fields.every((field) => Array.isArray(daily[field])) ||
    daily.time.length === 0 ||
    !fields.every((field) => daily[field].length === daily.time.length)
  ) {
    throw new Error('Weather service returned incomplete forecast data.');
  }
}

export async function getForecast(latitude, longitude, signal) {
  if (
    !Number.isFinite(latitude) || !Number.isFinite(longitude) ||
    Math.abs(latitude) > 90 || Math.abs(longitude) > 180
  ) {
    throw new Error('The selected city has invalid coordinates.');
  }
  const url = new URL(FORECAST_URL);
  url.searchParams.set('latitude', String(latitude));
  url.searchParams.set('longitude', String(longitude));
  url.searchParams.set('current', 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,is_day');
  url.searchParams.set('daily', 'temperature_2m_min,temperature_2m_max,weather_code,precipitation_probability_max');
  url.searchParams.set('forecast_days', '7');
  url.searchParams.set('timezone', 'auto');
  const data = await fetchJson(url, signal, 'load the forecast');
  assertValidWeather(data);

  return {
    observedAt: data.current.time || null,
    current: {
      temperature: data.current.temperature_2m,
      feelsLike: data.current.apparent_temperature,
      humidity: data.current.relative_humidity_2m,
      windSpeed: data.current.wind_speed_10m,
      weatherCode: data.current.weather_code,
      isDay: data.current.is_day === 1,
    },
    daily: data.daily.time.map((date, index) => ({
      date,
      min: data.daily.temperature_2m_min[index],
      max: data.daily.temperature_2m_max[index],
      weatherCode: data.daily.weather_code[index],
      rainChance: data.daily.precipitation_probability_max?.[index] ?? null,
    })),
    timezone: data.timezone || null,
  };
}
