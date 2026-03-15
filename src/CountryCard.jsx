import "./CountryCard.css";

const CountryCard = ({ country }) => {
  return (
    <div className="country">
      <img src={country.flags.png} alt="флаг" className="country__flag" />
      <div className="country__info">
        <h2 className="country__name">{country.name}</h2>
        <span>Population: {country.population}</span>
        <span>Region: {country.region}</span>
        <span>Capital: {country.capital}</span>
      </div>
    </div>
  );
};

export default CountryCard;
