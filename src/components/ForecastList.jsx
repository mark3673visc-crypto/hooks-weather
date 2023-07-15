import ForecastCard from './ForecastCard';
import styles from '../styles/ForecastList.module.css';

function ForecastList({ daily, unit }) {
  if (!Array.isArray(daily) || daily.length === 0) return null;
  return (
    <section aria-labelledby="forecast-heading" className={styles.section}>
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
