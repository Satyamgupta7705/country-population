export const SearchFilter = ({
  search,
  setSearch,
  filter,
  setFilter,
  sort,
  setSort,
}) => {
  return (
    <section className="section-searchFilter container">
      <div>
        <input
          type="search"
          placeholder="search"
          aria-label="Search a country by name"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div>
        <button aria-pressed={sort === "asc"} onClick={() => setSort("asc")}>
          Asc
        </button>
      </div>

      <div>
        <button aria-pressed={sort === "desc"} onClick={() => setSort("desc")}>
          Desc
        </button>
      </div>

      <div>
        <select
          className="select-section"
          aria-label="Filter by region"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="all">All</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Antarctic">Antarctic</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>
    </section>
  );
};
