# Country Explorer

A web application built with vanilla JavaScript, HTML5, and CSS3 that lets users search for countries and inspect live weather conditions using public REST APIs.

## Features

- Search countries by name using the **REST Countries API** (via `corsproxy.io` to handle browser CORS restrictions)
- Display country flag, capital, population, region, area, primary language, and currency
- Fetch live weather details (temperature, feels-like, condition, humidity, wind speed, pressure, and icon) from **OpenWeatherMap** in a modal view

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (Fetch API)
- REST Countries API (`restcountries.com`)
- OpenWeatherMap API (`openweathermap.org`)

## How to Run

Open `index.html` directly in any modern web browser, or clone the repository:

```bash
git clone https://github.com/sadman160400/country-explorer.git
cd country-explorer
```

## Notes

- Because this is a pure client-side static app, API requests to OpenWeatherMap are made directly from the browser. If hosting your own fork, replace `WEATHER_KEY` in `script.js` with your own OpenWeatherMap API key (or route requests through a backend proxy).

## License

This project is licensed under the [MIT License](LICENSE).
