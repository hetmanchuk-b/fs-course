import axios from "axios";

const apiUrlAll = 'https://studies.cs.helsinki.fi/restcountries/api/all'
const apiUrlName = 'https://studies.cs.helsinki.fi/restcountries/api/name'

export const getAll = () => {
  const req = axios.get(apiUrlAll);
  return req.then((res) => res.data)
}

export const getByName = (name) => {
  const req = axios.get(`${apiUrlName}/${name}`)
  return req.then((res) => res.data)
}

export default {getAll, getByName}