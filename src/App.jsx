import { useEffect, useState } from 'react';
import SearchBar from './components/SearchBar';
import CityList from './components/CityList';
import CurrentWeather from './components/CurrentWeather';
import ForecastList from './components/ForecastList';
import UnitToggle from './components/UnitToggle';
import RecentSearches from './components/RecentSearches';
import useDebounce from './hooks/useDebounce';
import useLocalStorage from './hooks/useLocalStorage';
import { searchCities, getForecast, isValidCity } from './api/openMeteo';
import { rememberCity, sanitizeRecentCities } from './utils/recentCities';
import styles from './styles/App.module.css';

function App() {
  const [query, setQuery] = useState('');
  const trimmedQuery = query.trim();
  const debouncedQuery = useDebounce(trimmedQuery, 350);
  const [cities, setCities] = useState(null);
  const [citiesLoading, setCitiesLoading] = useState(false);
  const [citiesError, setCitiesError] = useState(null);

  // Preserve user's selection across reloads, but safely ignore invalid storage.
  const [storedCity, setStoredCity] = useLocalStorage('selectedCity', null);
  const selectedCity = isValidCity(storedCity) ? storedCity : null;
  const [forecast, setForecast] = useState(null);
  const [forecastLoading, setForecastLoading] = useState(false);
  const [forecastError, setForecastError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [storedUnit, setUnit] = useLocalStorage('unit', 'C');
  const unit = storedUnit === 'F' ? 'F' : 'C';
  const [storedRecent, setRecent] = useLocalStorage('recentCities', []);
  const recent = sanitizeRecentCities(storedRecent);

  useEffect(() => {
    if (debouncedQuery.length < 2) {
      setCities(null);
      setCitiesLoading(false);
      setCitiesError(null);
      return;
    }
    const controller = new AbortController();
    setCities(null);
    setCitiesLoading(true);
    setCitiesError(null);

    searchCities(debouncedQuery, controller.signal)
      .then(setCities)
      .catch((error) => {
        if (error.name !== 'AbortError') setCitiesError(error.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setCitiesLoading(false);
      });
    return () => controller.abort();
  }, [debouncedQuery]);

  const cityId = selectedCity ? selectedCity.id : null;
  const latitude = selectedCity ? selectedCity.latitude : null;
  const longitude = selectedCity ? selectedCity.longitude : null;

  useEffect(() => {
    if (cityId === null) {
      setForecast(null);
      setForecastError(null);
      setForecastLoading(false);
      return;
    }
    const controller = new AbortController();
    setForecast(null); // Never show another city's forecast while fetching.
    setForecastLoading(true);
    setForecastError(null);

    getForecast(latitude, longitude, controller.signal)
      .then(setForecast)
      .catch((error) => {
        if (error.name !== 'AbortError') setForecastError(error.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setForecastLoading(false);
      });
    return () => controller.abort();
  }, [cityId, latitude, longitude, reloadKey]);

  function handleSelectCity(city) {
    setQuery('');
    setCities(null);
    setCitiesError(null);
    setCitiesLoading(false);
    setRecent((previous) => rememberCity(previous, city));
    if (selectedCity?.id === city.id) {
      setReloadKey((value) => value + 1);
    } else {
      setStoredCity(city);
    }
  }

  const isDebouncing = trimmedQuery.length >= 2 && debouncedQuery !== trimmedQuery;
  const showSearchResults = trimmedQuery.length >= 2 && !isDebouncing;

  return (
    <main className={styles.app}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>CITY WEATHER · LIVE FORECAST</p>
          <h1 className={styles.title}><span aria-hidden="true">⛅</span> Hooks Weather</h1>
          <p className={styles.subtitle}>Know the conditions. Plan the day.</p>
        </div>
        <UnitToggle unit={unit} onChange={setUnit} />
      </header>

      <section className={styles.searchArea} aria-label="Find weather by city">
        <SearchBar value={query} onChange={setQuery} />
        {isDebouncing && <p className={styles.status} role="status">Finding matching cities…</p>}
        {showSearchResults && (
          <CityList cities={cities} loading={citiesLoading} error={citiesError} onSelect={handleSelectCity} />
        )}
        <RecentSearches cities={recent} onSelect={handleSelectCity} onClear={() => setRecent([])} />
      </section>

      <section aria-live="polite" aria-atomic="true">
        {forecastLoading && <p className={styles.status} role="status">Loading the latest forecast…</p>}
        {forecastError && (
          <div className={styles.error} role="alert">
            <span>{forecastError}</span>
            <button className={styles.retry} onClick={() => setReloadKey((value) => value + 1)}>Retry</button>
          </div>
        )}
      </section>

      {!forecastLoading && !forecastError && forecast && selectedCity && (
        <>
          <CurrentWeather city={selectedCity} current={forecast.current} unit={unit} observedAt={forecast.observedAt} />
          <ForecastList daily={forecast.daily} unit={unit} />
        </>
      )}

      {!selectedCity && (
        <section className={styles.empty}>
          <div className={styles.emptyIcon} aria-hidden="true">☀️</div>
          <h2>Your forecast starts here</h2>
          <p>Search for a city to see current conditions and the next seven days.</p>
        </section>
      )}
      <footer className={styles.footer}>
        Data: <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a>
      </footer>
    </main>
  );
}

export default App;
