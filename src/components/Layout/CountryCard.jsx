import { NavLink } from "react-router-dom";
import { formatPopulation } from "../../api/postApi";

export const CountryCard = ({ country }) => {
  const { flags, name, population, region, capital } = country;
  return (
    <li className="country-card card">
      <div className="container-card bg-white-box">
        <img src={flags.svg} alt={flags.alt} loading="lazy" />

        <div className="countryInfo">
          <p className="card-title" title={name.common}>
            {name.common}
          </p>
          <p>
            <span className="card-description">Population: </span>
            {formatPopulation(population)}
          </p>
          <p>
            <span className="card-description">Region: </span>
            {region}
          </p>
          <p>
            <span className="card-description">Capital: </span>
            {capital.join(", ") || "None"}
          </p>

          <NavLink
            className="btn-link"
            to={`/country/${encodeURIComponent(name.common)}`}
          >
            Read More
          </NavLink>
        </div>
      </div>
    </li>
  );
};
