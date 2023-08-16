import styles from '../styles/UnitToggle.module.css';

function UnitToggle({ unit, onChange }) {
  return (
    <div className={styles.toggle} role="group" aria-label="Temperature unit">
      {['C', 'F'].map((option) => (
        <button key={option} type="button" aria-pressed={option === unit}
          className={option === unit ? styles.active : styles.button}
          onClick={() => onChange(option)}>°{option}</button>
      ))}
    </div>
  );
}
export default UnitToggle;
