import ForecastCard from './ForecastCard';
import styles from '../styles/ForecastList.module.css';

function ForecastList({ daily, unit }) {
  if (!Array.isArray(daily) || daily.length === 0) return null;
  return (
    <section aria-labelledby="forecast-heading" className={styles.section}>
      <div className={styles.headingRow}>
        <h3 id="forecast-heading" className={styles.heading}>7-day forecast</h3>
        <span className={styles.hint}>High / Low</span>
      </div>
      <div className={styles.list}>
        {daily.map((day) => (
          <ForecastCard key={day.date} date={day.date} min={day.min} max={day.max}
            code={day.weatherCode} rainChance={day.rainChance} unit={unit} />
        ))}
      </div>
    </section>
  );
}
export default ForecastList;
