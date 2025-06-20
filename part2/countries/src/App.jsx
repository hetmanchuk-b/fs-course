import {useEffect, useState} from "react";
import countriesService from './services/countries.js'
import weatherService from './services/weather.js'
import CountryView from "./components/CountryView.jsx";
import Filter from "./components/Filter.jsx";
import CountriesList from "./components/CountriesList.jsx";

function App() {
  const [filter, setFilter] = useState('')
  const [countries, setCountries] = useState(null)
  const [foundNames, setFoundNames] = useState(null)
  const [capitalWeather, setCapitalWeather] = useState(null)
  const [weatherError, setWeatherError] = useState(null)

  useEffect(() => {
    countriesService
      .getAll()
      .then((countriesData) => {
        setCountries(countriesData)
      })
      .catch((error) => {
        console.error("Fetching countries error", error)
      })
  }, []);

  useEffect(() => {
    if (!!foundNames && foundNames.length === 1) {
      const lat = foundNames[0].capitalInfo?.latlng?.[0] ?? foundNames[0].latlng[0]
      const lon = foundNames[0].capitalInfo?.latlng?.[1] ?? foundNames[0].latlng[1]
      weatherService
        .getWeather(lat, lon)
        .then((data) => {
          setCapitalWeather({
            temperature: data.current.temp_c,
            windSpeed: data.current.wind_kph,
            icon: `https:${data.current.condition.icon}`
          })
        })
        .catch((error) => {
          console.error("Fetching weather error: ", error)
          setWeatherError('Failed to get weather for this location')
        })
    } else {
      setCapitalWeather(null)
    }
  }, [foundNames]);

  useEffect(() => {
    if (!countries) return
    const results = countries.filter((country) => {
      return country.name.common.toLowerCase().includes(filter.toLowerCase())
    })
    setFoundNames(results)
  }, [filter]);

  if (!countries) {
    return (
      <div>Loading countries...</div>
    )
  }

  return (
    <div>
      <Filter filter={filter} setFilter={setFilter} />

      {!!foundNames && (
        <>
          {foundNames.length > 10 ? (
            <p>Too many matches, specify another filter</p>
          ) : (
            <>
              {foundNames.length === 0 ? (
                <p>No country found</p>
              ) : foundNames.length === 1 ? (
                <CountryView country={foundNames[0]} weather={capitalWeather} weatherError={weatherError} />
              ) : (
                <CountriesList countries={foundNames} setFilter={setFilter} />
              )}
            </>
          )}
        </>
      )}
    </div>
  )
}

export default App
