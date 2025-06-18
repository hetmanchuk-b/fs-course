import { useState } from 'react'

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]

  const [votes, setVotes] = useState(Array.from({ length: anecdotes.length }).fill(0))
  const [selected, setSelected] = useState(0)
  const [mostVotedId, setMostVotedId] = useState(null)

  const getRandomAnecdoteId = () => {
    return Math.floor(Math.random() * anecdotes.length)
  }

  const handleNext = () => {
    const id = getRandomAnecdoteId()
    setSelected(id)
  }

  const handleVote = () => {
    const votesCopy = votes.concat()
    votesCopy[selected] = votes[selected] + 1
    setVotes(votesCopy)

    const maxVotes = Math.max(...votesCopy)
    setMostVotedId(votesCopy.findIndex((val) => val === maxVotes))
  }

  return (
    <div>
      <h1>Anecdote of the day</h1>
      <Anecdote text={anecdotes[selected]} votes={votes[selected]} />
      <div>
        <button onClick={handleVote}>vote</button>
        <button onClick={handleNext}>next anecdote</button>
      </div>
      {mostVotedId > 0 && <h2>Anecdote with most votes</h2>}
      <Anecdote text={anecdotes[mostVotedId]} votes={votes[mostVotedId]} />
    </div>
  )
}

const Anecdote = ({text, votes}) => {
  if (!text) return null
  return (
    <>
      <p>{text}</p>
      {votes > 0 && (
        <p>has {votes} {votes === 1 ? 'vote' : 'votes'}</p>
      )}
    </>
  )
}

export default App