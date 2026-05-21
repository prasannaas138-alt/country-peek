function CountryCard({ country }) {
  return (
    <div className="country-card">
      <div className="country-flag">
        {country.flag}
      </div>
      <div className="country-info">
        <h3>{country.name}</h3>
        <p>Capital: {country.capital}</p>
        <p>Region: {country.region}</p>
      </div>
    </div>
  )
}

export default CountryCard
