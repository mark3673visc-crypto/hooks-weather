import styles from '../styles/CityList.module.css';

function CityList({ cities, loading, error, onSelect }) {
  if (cities === null) return null;
  return (
    <ul className={styles.list} aria-label="City search results">
      {cities.map((city) => (
        <li key={city.id}>
          <button type="button" className={styles.item} onClick={() => onSelect(city)}>
            <span className={styles.details}>
              <strong>{city.name}</strong>
              <span className={styles.meta}>{[city.admin1, city.country].filter(Boolean).join(', ')}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export default CityList;
