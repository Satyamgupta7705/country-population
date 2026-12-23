import { useEffect } from "react";
import { NavLink, useParams } from "react-router-dom";
import {
  formatPopulation,
  getBorderNames,
  getCountryIndData,
} from "../../api/postApi";

export const CountryDetails = () => {
  const { id } = useParams();
  const country = getCountryIndData(id);

  // open the details from the top, not from the old scroll position
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!country) {
    return (
      <section className="message-section container">
        <h2 className="container-title">We could not find “{id}”</h2>
        <NavLink to="/country" className="btn-link">
          See All Countries
        </NavLink>
      </section>
    );
  }

  const nativeNames = [
    ...new Set(Object.values(country.name.nativeName).map((n) => n.common)),
  ];
  const borders = getBorderNames(country.borders);

  const details = [
    ["Native Names", nativeNames.join(", ")],
    ["Population", formatPopulation(country.population)],
    ["Region", country.region],
    ["Sub Region", country.subregion],
    ["Capital", country.capital.join(", ")],
    ["Top Level Domain", country.tld.join(", ")],
    [
      "Currencies",
      Object.values(country.currencies)
        .map((currency) => currency.name)
        .join(", "),
    ],
    ["Languages", Object.values(country.languages).join(", ")],
  ];

  return (
    <section className="card country-details-card container">
      <div className="container-card bg-white-box">
        <div className="country-image grid grid-two-cols">
          <img
            src={country.flags.svg}
            alt={country.flags.alt}
            className="flag"
          />
          <div className="country-content">
            <h2 className="card-title">{country.name.official}</h2>

            <div className="infoContainer">
              {details.map(([label, value]) => (
                <p key={label}>
                  <span className="card-description">{label}: </span>
                  {value || "None"}
                </p>
              ))}
              <p>
                <span className="card-description">Borders: </span>
                {borders.length === 0
                  ? "No land borders"
                  : borders.map((name, index) => (
                      <span key={name}>
                        {index > 0 && ", "}
                        <NavLink
                          className="border-link"
                          to={`/country/${encodeURIComponent(name)}`}
                        >
                          {name}
                        </NavLink>
                      </span>
                    ))}
              </p>
            </div>
          </div>
        </div>
        <div className="country-card-backBtn">
          <NavLink to="/country" end className="btn-link">
            Go Back
          </NavLink>
        </div>
      </div>
    </section>
  );
};
