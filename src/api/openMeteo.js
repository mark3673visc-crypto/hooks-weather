const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

async function fetchJson(url, signal, operation) {
  let response;
  try {
    response = await fetch(url, { signal });
  } catch (error) {
    if (error?.name === 'AbortError') throw error;
    throw new Error(`Could not ${operation}. Check your connection and try again.`);
  }

  if (!response.ok) {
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
  return data.results
    .map(({ id, name, country, admin1, latitude, longitude, timezone }) => ({
      id, name, country, admin1, latitude, longitude, timezone,
    }));
}
