import styles from '../styles/CityList.module.css';

function CityList({ cities, loading, error, onSelect }) {
  if (loading) return <p className={styles.status} role="status">Searching cities…</p>;
  if (error) return <p className={styles.error} role="alert">{error}</p>;
  if (cities === null) return null;
  if (cities.length === 0) return <p className={styles.status}>No matching cities. Try a more specific name.</p>;

  return (
    <ul className={styles.list} aria-label="City search results">
      {cities.map((city) => (
        <li key={city.id}>
          <button type="button" className={styles.item} onClick={() => onSelect(city)}>
            <span className={styles.locationIcon} aria-hidden="true">⌖</span>
            <span className={styles.details}>
              <strong>{city.name}</strong>
              <span className={styles.meta}>{[city.admin1, city.country].filter(Boolean).join(', ')}</span>
            </span>
            <span className={styles.arrow} aria-hidden="true">→</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export default CityList;
