import {useDispatch} from "react-redux";
import {useState} from "react";
import {createAnecdote} from "../reducers/anecdoteReducer.js";
import {setNotification} from "../reducers/notificationReducer.js";

const AnecdoteForm = () => {
  const dispatch = useDispatch();
  const [anecdote, setAnecdote] = useState('')
  const handleCreateAnecdote = (e) => {
    e.preventDefault();
    dispatch(createAnecdote(anecdote))
    setAnecdote('')
    dispatch(setNotification(`Anecdote ${anecdote} created`, 10))
  }
  return (
    <div>
      <h2>create new</h2>
      <form onSubmit={handleCreateAnecdote}>
        <div>
          <input
            value={anecdote}
            onChange={(e) => setAnecdote(e.target.value)}
            type='text'
          />
        </div>
        <button type="submit">create</button>
      </form>
    </div>
  );
};

export default AnecdoteForm;