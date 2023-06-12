import { useEffect, useState } from 'react';
import SearchBar from './components/SearchBar';
import CityList from './components/CityList';
import useDebounce from './hooks/useDebounce';
import { searchCities } from './api/openMeteo';
import styles from './styles/App.module.css';

function App() {
  const [query, setQuery] = useState('');
  const trimmedQuery = query.trim();
  const debouncedQuery = useDebounce(trimmedQuery, 350);
  const [cities, setCities] = useState(null);
  const [citiesLoading, setCitiesLoading] = useState(false);
  const [citiesError, setCitiesError] = useState(null);

  const [selectedCity, setSelectedCity] = useState(null);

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

  function handleSelectCity(city) {
    setQuery('');
    setCities(null);
    setCitiesError(null);
    setCitiesLoading(false);
    setSelectedCity(city);
  }

  const showSearchResults = trimmedQuery.length >= 2;

  return (
    <main className={styles.app}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}><span aria-hidden="true">⛅</span> Hooks Weather</h1>
          <p className={styles.subtitle}>Know the conditions. Plan the day.</p>
        </div>
      </header>

      <section className={styles.searchArea} aria-label="Find weather by city">
        <SearchBar value={query} onChange={setQuery} />
        {showSearchResults && (
          <CityList cities={cities} loading={citiesLoading} error={citiesError} onSelect={handleSelectCity} />
        )}
      </section>

    </main>
  );
}

export default App;
