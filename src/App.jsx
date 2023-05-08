import { useEffect, useState } from 'react';
import styles from './styles/App.module.css';

function App() {

  return (
    <main className={styles.app}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}><span aria-hidden="true">⛅</span> Hooks Weather</h1>
          <p className={styles.subtitle}>Know the conditions. Plan the day.</p>
        </div>
      </header>
    </main>
  );
}

export default App;
