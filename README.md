# GeoLens 🌐 — Global Country, Culture & Currency Explorer

An interactive atlas of 14 countries across 6 continents. Explore landmarks, culture and everyday life, convert currencies with live rates, and plan trip budgets.

*Live demo:* https://gulnaveen14-jpg.github.io/geolens/

## Features

- Search countries by name, capital or national hero, and filter by continent
- Country pages with flag, key facts, 3 famous places and local life
- Currency converter with live exchange rates (saved rates are used if the internet is unavailable)
- Trip budget estimator that shows your total in local currency
- Compare two countries side by side
- Favorites saved in the browser (localStorage)
- Random country button
- Responsive design for phones, tablets and laptops

## Built with

- HTML5
- CSS3 (Grid, Flexbox, media queries)
- JavaScript (DOM manipulation, fetch API, localStorage)
- Open Exchange Rates API (open.er-api.com) for live currency rates
- FlagCDN for country flags

## Project structure


├── index.html     Home page (hero, tools, country directory, compare)
├── country.html   Country detail page
├── style.css      All styling and responsive layout
├── data.js        Country data (facts, places, saved rates)
├── script.js      Search, filters, converters, favorites, compare
└── images/        Landmark and hero photos


## How to run

1. Download or clone this repository.
2. Open index.html in a browser.

No installation is needed. Live rates and flags need an internet connection.

## What I learned

- Organizing a website into separate HTML, CSS and JavaScript files
- Building a data-driven site from a JavaScript array
- Fetching live data from an API with fallback handling
- Making a layout responsive for different screen sizes
- Publishing a project with Git and GitHub Pages

## Author

Naveen Gul
1st-semester ICT final project — FCIT, University of the Punjab, Lahore.
www.linkedin.com/in/naveen-gul-8477083ba