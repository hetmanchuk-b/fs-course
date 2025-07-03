import {useParams, useNavigate} from "react-router-dom";
import PropTypes from "prop-types";

const Anecdote = ({anecdotes}) => {
  const navigate = useNavigate();
  const id = useParams().id
  const anecdote = anecdotes.find((anecdote) => anecdote.id === Number(id))

  if (!anecdote) {
    navigate('/')
  }

  return (
    <div>
      <h2>{anecdote.content} by {anecdote.author}</h2>
      <p>has {anecdote.votes} {anecdote.votes === 1 ? 'vote' : 'votes'}</p>
      <p>
        form more info see <a href={anecdote.info} rel="noreferrer" target="_blank">{anecdote.info}</a>
      </p>
    </div>
  );
};

Anecdote.propTypes = {
  anecdotes: PropTypes.array.isRequired,
}

export default Anecdote;