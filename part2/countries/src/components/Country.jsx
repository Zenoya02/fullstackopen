import Weather from './Weather'

const Country = ({ country }) => {
  // a few places like Antarctica have no capital or languages
  const capital = country.capital ? country.capital[0] : null
  const languages = country.languages ? Object.values(country.languages) : []

  return (
    <div>
      <h1>{country.name.common}</h1>
      <p>Capital {capital || '-'}</p>
      <p>Area {country.area}</p>
      <h2>Languages</h2>
      <ul>
        {languages.map(language => (
          <li key={language}>{language}</li>
        ))}
      </ul>
      <img src={country.flags.png} alt={country.flags.alt || `Flag of ${country.name.common}`} width="200" />
      {capital && country.capitalInfo.latlng && (
        <Weather key={capital} capital={capital} latlng={country.capitalInfo.latlng} />
      )}
    </div>
  )
}

export default Country
