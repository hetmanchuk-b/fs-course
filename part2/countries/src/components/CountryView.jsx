const CountryView = ({country, weather, weatherError}) => {
  return (
    <div>
      <h1>{country.name.common}</h1>
      <p>
        Capital <strong>{country.capital[0]}</strong> <br/>
        Area <strong>{country.area}</strong>
      </p>
      <h2>Languages</h2>
      <ul>
        {Object.values(country.languages).map((language) => (
          <li key={language}>{language}</li>
        ))}
      </ul>
      <div>
        <img
          src={country.flags.svg}
          alt=""
          style={{
            maxWidth: '100%',
          }}
        />
      </div>
      <h2>Weather in {country.capital[0]}</h2>
      {!!weather ? (
        <div>
          <p>Temperature {weather.temperature} Celsius</p>
          <img src={weather.icon} width={50} alt=""/>
          <p>Wind {weather.windSpeed} m/s</p>
        </div>
      ) : !!weatherError ? (
        <p>{weatherError}</p>
      ) : (
        <p>Loading weather...</p>
      )}
    </div>
  );
};

export default CountryView;