# Hooks Weather

A small weather dashboard built with React Hooks and CSS Modules
(Create React App 4, React 17).
Weather data comes from [Open-Meteo](https://open-meteo.com/) (no API key needed).

## Run

```bash
npm install
npm start
```

Open `http://localhost:3000`.

```bash
npm test       # unit tests (Jest)
npm run build  # production build in build/
```

The `.npmrc` file sets `--openssl-legacy-provider` so the older webpack 4
toolchain runs on current Node versions.

## Structure

| Path | Purpose |
| --- | --- |
| `public/index.html` | HTML template |
| `src/index.js` | Entry point |
| `src/App.jsx` | Main UI and state |
| `src/api/openMeteo.js` | City search and forecast requests |
| `src/components/` | UI components |
| `src/hooks/` | `useDebounce`, `useLocalStorage` |
| `src/utils/` | Unit conversion, weather codes, recent cities |
| `src/styles/` | CSS Modules |
| `src/**/*.test.js` | Tests |
