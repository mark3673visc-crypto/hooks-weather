// WMO weather codes used by Open-Meteo: https://open-meteo.com/en/docs
const WEATHER_CODES = {
  0: { label: 'Clear sky', emoji: '☀️' },
  1: { label: 'Mainly clear', emoji: '🌤️' },
  2: { label: 'Partly cloudy', emoji: '⛅' },
  3: { label: 'Overcast', emoji: '☁️' },
};

export function describeWeather(code) {
  return WEATHER_CODES[code] || { label: 'Unknown', emoji: '❔' };
}
