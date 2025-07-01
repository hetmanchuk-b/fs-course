import {createSlice} from "@reduxjs/toolkit";
import {asObject} from "../utils/anecdote-utils.js";
import anecdoteService from '../services/anecdotes'

const anecdoteSlice = createSlice({
  name: "anecdotes",
  initialState: [],
  reducers: {
    create(state, action) {
      const anecdote = asObject(action.payload)
      state.push(anecdote)
    },
    vote(state, action) {
      const id = action.payload
      return state
        .map((anec) => anec.id === id ? ({...anec, votes: anec.votes + 1}) : anec)
        .toSorted((a, b) => b.votes - a.votes)
    },
    append(state, action) {
      state.push(action.payload)
    },
    setAll(state, action) {
      return action.payload.toSorted((a, b) => b.votes - a.votes)
    }
  }
})

export const initializeAnecdotes = () => {
  return async (dispatch) => {
    const anecdotes = await anecdoteService.getAll()
    dispatch(anecdoteSlice.actions.setAll(anecdotes))
  }
}

export const createAnecdote = (content) => {
  return async (dispatch) => {
    const newAnecdote = await anecdoteService.createNew(content)
    dispatch(anecdoteSlice.actions.append(newAnecdote))
  }
}

export const voteAnecdote = (id, votes) => {
  return async (dispatch) => {
    await anecdoteService.updateVote(id, votes)
    dispatch(anecdoteSlice.actions.vote(id))
  }
}

export default anecdoteSlice.reducer