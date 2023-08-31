import { describeWeather } from '../utils/weatherCodes';
import { dayName, formatTemperature, formatPercent } from '../utils/units';
import styles from '../styles/ForecastCard.module.css';

function ForecastCard({ date, min, max, code, rainChance, unit }) {
  const { label, emoji } = describeWeather(code);
  return (
    <article className={styles.card} aria-label={`${date}: ${label}`}>
      <p className={styles.day}>{dayName(date)}</p>
      <p className={styles.date}>{date?.slice(5)}</p>
      <div className={styles.emoji} role="img" aria-label={label}>{emoji}</div>
      <p className={styles.temps}>
        <span className={styles.max}>{formatTemperature(max, unit)}</span>
        <span className={styles.min}>{formatTemperature(min, unit)}</span>
      </p>
      <p className={styles.rain} title="Maximum precipitation probability">☂ {formatPercent(rainChance)}</p>
    </article>
  );
}
export default ForecastCard;
