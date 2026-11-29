import { useState, useEffect } from 'react'
import Country from './components/Country'
import countryService from './services/countries'

const CountryList = ({ countries, onShow }) => {
  if (countries.length > 10) {
    return <p>Too many matches, specify another filter</p>
  }

  return (
    <div>
      {countries.map(country => (
        <div key={country.cca3}>
          {country.name.common} <button onClick={() => onShow(country)}>Show</button>
        </div>
      ))}
    </div>
  )
}

const App = () => {
  const [countries, setCountries] = useState([])
  const [filter, setFilter] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    countryService.getAll().then(allCountries => {
      setCountries(allCountries)
    })
  }, [])

  const handleFilterChange = event => {
    setFilter(event.target.value)
    setSelected(null)
  }

  const matches = countries.filter(country =>
    country.name.common.toLowerCase().includes(filter.toLowerCase())
  )

  let content = null
  if (selected) {
    content = <Country country={selected} />
  } else if (filter && matches.length === 1) {
    content = <Country country={matches[0]} />
  } else if (filter) {
    content = <CountryList countries={matches} onShow={setSelected} />
  }

  return (
    <div>
      <div>
        find countries <input value={filter} onChange={handleFilterChange} />
      </div>
      {content}
    </div>
  )
}

export default App
