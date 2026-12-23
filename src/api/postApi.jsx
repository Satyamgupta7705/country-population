import countries from "./countries.json";

// The REST Countries API now needs a private key, so the data is kept inside
// the project. The site works without any key and cannot break if an API does.

// all countries, sorted by name
export const getCountryData = () => countries;

// one country, found by its common name (the name used in the URL)
export const getCountryIndData = (name = "") =>
  countries.find(
    (country) => country.name.common.toLowerCase() === name.toLowerCase()
  );

// turns the codes of the neighbouring countries into names
export const getBorderNames = (codes = []) =>
  countries
    .filter((country) => codes.includes(country.code))
    .map((country) => country.name.common);

export const formatPopulation = (population) =>
  population === null ? "Not available" : population.toLocaleString("en-US");
