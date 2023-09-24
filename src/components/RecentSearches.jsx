import styles from '../styles/RecentSearches.module.css';

function RecentSearches({ cities, onSelect, onClear }) {
  if (cities.length === 0) return null;
  return (
    <div className={styles.recent} aria-label="Recent city searches">
      <span className={styles.title}>Recent:</span>
      {cities.map((city) => (
        <button type="button" key={city.id} className={styles.chip}
          onClick={() => onSelect(city)} title={[city.name, city.country].filter(Boolean).join(', ')}>
          {city.name}
        </button>
      ))}
      <button type="button" className={styles.clear} onClick={onClear}>Clear</button>
    </div>
  );
}
export default RecentSearches;
