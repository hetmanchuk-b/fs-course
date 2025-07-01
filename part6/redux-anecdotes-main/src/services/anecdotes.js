import axios from "axios";
import {asObject} from "../utils/anecdote-utils.js";

const baseUrl = "http://localhost:3001/anecdotes"

const getAll = async () => {
  const response = await axios.get(baseUrl);
  return response.data;
}

const createNew = async (content) => {
  const object = asObject(content)
  const response = await axios.post(baseUrl, object);
  return response.data;
}

const updateVote = async (id, votes) => {
  await axios.patch(`${baseUrl}/${id}`, {votes})
}

export default {getAll, createNew, updateVote}