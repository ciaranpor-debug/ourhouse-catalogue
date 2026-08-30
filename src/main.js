import './style.css';
import { getCityCoordinates, getWeather, weatherCodeToText } from './weatherApi';

const form = document.querySelector('#search-form');
const cityInput = document.querySelector('#city-input');
const searchButton = document.querySelector('#search-button');
const statusText = document.querySelector('#status');
const weatherContent = document.querySelector('#weather-content');
const currentWeather = document.querySelector('#current-weather');
const forecast = document.querySelector('#forecast');

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function setLoadingState(isLoading) {
  searchButton.disabled = isLoading;
  searchButton.textContent = isLoading ? 'Searching…' : 'Search';
}

function setStatus(message, isError = false) {
  statusText.textContent = message;
  statusText.style.color = isError ? '#b91c1c' : '#334155';
}

function renderCurrentWeather(city, weatherData) {
  const current = weatherData.current;
  const cityName = escapeHtml(city.name);
  const countryName = escapeHtml(city.country);
  currentWeather.innerHTML = `
    <h2>Current Weather</h2>
    <p><strong>${cityName}, ${countryName}</strong></p>
    <div class="metric-grid">
      <div class="metric">
        <p class="metric__label">Temperature</p>
        <p>${Math.round(current.temperature_2m)}°C</p>
      </div>
      <div class="metric">
        <p class="metric__label">Condition</p>
        <p>${weatherCodeToText(current.weather_code)}</p>
      </div>
      <div class="metric">
        <p class="metric__label">Humidity</p>
        <p>${current.relative_humidity_2m}%</p>
      </div>
      <div class="metric">
        <p class="metric__label">Wind speed</p>
        <p>${Math.round(current.wind_speed_10m)} km/h</p>
      </div>
    </div>
  `;
}

function renderForecast(weatherData) {
  const dates = weatherData.daily.time;
  const weatherCodes = weatherData.daily.weather_code;
  const maxTemps = weatherData.daily.temperature_2m_max;
  const minTemps = weatherData.daily.temperature_2m_min;

  const items = dates
    .map((date, index) => {
      const label = new Date(`${date}T12:00:00`).toLocaleDateString(undefined, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      });
      const safeLabel = escapeHtml(label);
      return `
        <li>
          <div>
            <strong>${safeLabel}</strong>
            <p>${weatherCodeToText(weatherCodes[index])}</p>
          </div>
          <div>
            <strong>${Math.round(maxTemps[index])}° / ${Math.round(minTemps[index])}°</strong>
          </div>
        </li>
      `;
    })
    .join('');

  forecast.innerHTML = `
    <h2>5-Day Forecast</h2>
    <ul class="forecast-list">${items}</ul>
  `;
}

async function handleSearch(event) {
  event.preventDefault();
  const cityName = cityInput.value.trim();

  if (cityName.length < 2) {
    weatherContent.classList.add('hidden');
    setStatus('Please enter at least 2 characters for a city name.', true);
    return;
  }

  try {
    setLoadingState(true);
    setStatus('Loading weather data...');

    const city = await getCityCoordinates(cityName);
    const weatherData = await getWeather(city.latitude, city.longitude);

    renderCurrentWeather(city, weatherData);
    renderForecast(weatherData);
    weatherContent.classList.remove('hidden');
    setStatus(`Showing weather for ${city.name}, ${city.country}.`);
  } catch (error) {
    weatherContent.classList.add('hidden');
    setStatus(error.message || 'Something went wrong while fetching weather data.', true);
  } finally {
    setLoadingState(false);
  }
}

form.addEventListener('submit', handleSearch);
