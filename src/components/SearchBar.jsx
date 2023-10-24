import styles from '../styles/SearchBar.module.css';

function SearchBar({ value, onChange }) {
  return (
    <div className={styles.searchBar}>
      <label htmlFor="city-search" className={styles.label}>Search any city worldwide</label>
      <div className={styles.inputWrap}>
        <span className={styles.searchIcon} aria-hidden="true">⌕</span>
        <input id="city-search" type="search" className={styles.input}
          placeholder="Try Manila, London, or Tokyo…" autoComplete="off"
          value={value} onChange={(event) => onChange(event.target.value)} />
      </div>
      {value.trim().length === 1 && <p className={styles.hint}>Enter at least two characters.</p>}
    </div>
  );
}
export default SearchBar;
