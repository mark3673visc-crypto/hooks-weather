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

