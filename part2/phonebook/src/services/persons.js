import axios from "axios";

const apiUrl = 'http://localhost:3002/persons'

const getAll = () => {
  const request = axios.get(apiUrl);
  return request.then(res => res.data)
}

const create = (newPerson) => {
  const request = axios.post(apiUrl, newPerson);
  return request.then(res => res.data)
}

const update = (id, changedPerson) => {
  const request = axios.put(`${apiUrl}/${id}`, changedPerson);
  return request.then(res => res.data)
}

const remove = (id) => {
  const request = axios.delete(`${apiUrl}/${id}`);
  return request.then(res => res.data)
}

export default {getAll, create, update, remove}