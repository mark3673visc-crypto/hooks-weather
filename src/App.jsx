import { useEffect, useState } from 'react';
import SearchBar from './components/SearchBar';
import styles from './styles/App.module.css';

function App() {
  const [query, setQuery] = useState('');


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
      </section>

    </main>
  );
}

export default App;
