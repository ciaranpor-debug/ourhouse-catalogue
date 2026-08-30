# Weather Dashboard

A simple, responsive weather dashboard built with HTML, CSS, and vanilla JavaScript using Vite.

## Features

- Search weather by city name
- Current weather view:
  - Temperature
  - Condition
  - Humidity
  - Wind speed
- 5-day forecast view
- Loading and error states for API requests
- Basic input validation with user-friendly messages

## API

This app uses free Open-Meteo APIs:

- Geocoding: `https://geocoding-api.open-meteo.com/v1/search`
- Forecast: `https://api.open-meteo.com/v1/forecast`

No API key is required.

## Project Structure

- `/index.html` – page structure
- `/src/main.js` – app behavior and rendering
- `/src/weatherApi.js` – weather/geocoding API calls and weather code mapping
- `/src/style.css` – styling

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the dev server:

   ```bash
   npm run dev
   ```

3. Open the local URL shown in your terminal (typically `http://localhost:5173`).

## Build for Production

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Notes

- No environment variables are needed for the current implementation.
- `.env` is ignored in `.gitignore` to avoid accidentally committing secrets.
