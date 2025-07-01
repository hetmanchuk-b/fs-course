import {useDispatch, useSelector} from "react-redux";
import {voteAnecdote} from "../reducers/anecdoteReducer.js";
import {setNotification} from "../reducers/notificationReducer.js";

const AnecdoteList = () => {
  const MAX_SNIPPET_LENGTH = 42;
  const anecdotes = useSelector(({anecdotes, filter}) => {
    return [...anecdotes].filter((anecdote) => anecdote.content.toLowerCase().includes(filter.toLowerCase()));
  })
  const dispatch = useDispatch()

  const vote = (id, content, votes) => {
    dispatch(voteAnecdote(id, votes + 1))
    const snippet = content.slice(0, MAX_SNIPPET_LENGTH)
    const isLong = snippet.length < MAX_SNIPPET_LENGTH
    dispatch(setNotification(`You voted "${snippet.trim()}${isLong ? '' : '...'}"`, 5))
  }
  return (
    <>
      {anecdotes.map(anecdote =>
        <div key={anecdote.id}>
          <div>
            {anecdote.content}
          </div>
          <div>
            has {anecdote.votes}
            <button
              onClick={() => vote(anecdote.id, anecdote.content, anecdote.votes)}
            >
              vote
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AnecdoteList;