import { useState, useEffect } from 'react'
import weatherService from '../services/weather'

const Weather = ({ capital, latlng }) => {
  const [weather, setWeather] = useState(null)
  const [failed, setFailed] = useState(false)

  const [lat, lon] = latlng

  useEffect(() => {
    weatherService
      .getWeather(lat, lon)
      .then(data => setWeather(data))
      .catch(() => setFailed(true))
  }, [lat, lon])

  if (failed) {
    return <p>Could not load weather for {capital}</p>
  }

  if (!weather) {
    return null
  }

  const icon = weather.weather[0]

  return (
    <div>
      <h2>Weather in {capital}</h2>
      <p>Temperature {weather.main.temp} Celsius</p>
      <img src={`https://openweathermap.org/img/wn/${icon.icon}@2x.png`} alt={icon.description} />
      <p>Wind {weather.wind.speed} m/s</p>
    </div>
  )
}

export default Weather
