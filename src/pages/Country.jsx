import { useState } from "react";
import { getCountryData } from "../api/postApi";
import { CountryCard } from "../components/Layout/CountryCard";
import { SearchFilter } from "../components/UI/SerachFilter";

export const Country = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("asc");

  const searchText = search.trim().toLowerCase();

  // here is the main logic
  const filterCountries = getCountryData()
    .filter(
      (country) =>
        country.name.common.toLowerCase().includes(searchText) &&
        (filter === "all" || country.region === filter)
    )
    .sort((a, b) =>
      sort === "asc"
        ? a.name.common.localeCompare(b.name.common)
        : b.name.common.localeCompare(a.name.common)
    );

  return (
    <section className="country-section">
      <SearchFilter
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        sort={sort}
        setSort={setSort}
      />

      <p className="country-count container" aria-live="polite">
        {filterCountries.length === 0
          ? "No country found. Try another name or region."
          : `${filterCountries.length} countries and territories`}
      </p>

      <ul className="grid grid-four-cols">
        {filterCountries.map((curCountry) => (
          <CountryCard country={curCountry} key={curCountry.code} />
        ))}
      </ul>
    </section>
  );
};
