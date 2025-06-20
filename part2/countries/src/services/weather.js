import axios from "axios";

const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
const getWeatherUrl = (lat, lon) => {
  return `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${lat},${lon}`;
}

const getWeather = (lat, lon) => {
  const url = getWeatherUrl(lat, lon)
  const req = axios.get(url);
  return req.then((res) => res.data)
}

export default {getWeather}

