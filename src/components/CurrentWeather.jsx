import { describeWeather } from '../utils/weatherCodes';
import { formatTemperature, formatPercent } from '../utils/units';
import styles from '../styles/CurrentWeather.module.css';

function CurrentWeather({ city, current, unit, observedAt }) {
  const { label, emoji } = describeWeather(current.weatherCode);
  return (
    <section className={styles.card} aria-labelledby="current-heading">
      <div className={styles.header}>
        <div>
          <p className={styles.overline}>CURRENT CONDITIONS</p>
          <h2 id="current-heading" className={styles.city}>{city.name}</h2>
          <p className={styles.region}>{[city.admin1, city.country].filter(Boolean).join(', ')}</p>
        </div>
        <span className={styles.emoji} role="img" aria-label={label}>{emoji}</span>
      </div>
      <div className={styles.temperature}>{formatTemperature(current.temperature, unit)}</div>
      <p className={styles.condition}>{label}</p>
      <div className={styles.stats}>
        <div><span>Feels like</span><strong>{formatTemperature(current.feelsLike, unit)}</strong></div>
        <div><span>Humidity</span><strong>{formatPercent(current.humidity)}</strong></div>
        <div><span>Wind</span><strong>{Number.isFinite(current.windSpeed) ? `${Math.round(current.windSpeed)} km/h` : '—'}</strong></div>
      </div>
      {observedAt && <p className={styles.timestamp}>Latest reported conditions: {observedAt.replace('T', ' ')} (local time)</p>}
    </section>
  );
}
export default CurrentWeather;
