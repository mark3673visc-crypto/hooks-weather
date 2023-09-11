import { isValidCity } from '../api/openMeteo.js';

export const MAX_RECENT = 5;

/** Keep storage small, tolerate legacy/corrupt entries, and avoid duplicate cities. */
export function sanitizeRecentCities(value) {
  if (!Array.isArray(value)) return [];
  const ids = new Set();
  return value.filter((city) => {
    if (!isValidCity(city) || ids.has(city.id)) return false;
    ids.add(city.id);
    return true;
  }).slice(0, MAX_RECENT);
}

export function rememberCity(previous, city) {
  if (!isValidCity(city)) return sanitizeRecentCities(previous);
  return sanitizeRecentCities([city, ...sanitizeRecentCities(previous).filter((item) => item.id !== city.id)]);
}
