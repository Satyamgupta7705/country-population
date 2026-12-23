# WorldAtlas

Explore 250 countries and territories: search by name, filter by region, sort, and open a page for each one.

**Live site:** https://country-population-one.vercel.app

## Features

- Search, region filter and A to Z / Z to A sorting
- A page for every country with population, capital, languages, currencies, domain and borders
- Links between neighbouring countries
- Works on phone and desktop
- No API key needed, because the data is part of the project

## Built with

React 19, React Router 7, Vite and plain CSS.

## Run it on your computer

```bash
git clone https://github.com/satyamgupta77/country-population.git
cd country-population
npm install
npm run dev
```

Other commands: `npm run build` makes the production files and `npm run lint` checks the code.

## Folders

| Folder | What is inside |
| --- | --- |
| `src/pages` | Home, About, Country, Contact and the error page |
| `src/components` | Header, footer, search bar, country card and details |
| `src/api` | Country data and the functions that read it |

## Data

- Country details: [mledoze/countries](https://github.com/mledoze/countries), under the Open Database License (ODbL)
- Population: [World Bank](https://data.worldbank.org/indicator/SP.POP.TOTL) figures for up to 2025. Places the World Bank does not list use older estimates.
- Flags: [Flagpedia](https://flagpedia.net)

## Author

Satyam Gupta: [GitHub](https://github.com/satyamgupta77) · [LinkedIn](https://www.linkedin.com/in/satyam-gupta-180720sg)
