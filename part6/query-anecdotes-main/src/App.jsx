import AnecdoteForm from './components/AnecdoteForm'
import Notification from './components/Notification'
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {getAnecdotes, updateAnecdoteVote} from "./requests.js";
import NotificationContext from "./context/NotificationContext.jsx";
import {useContext} from "react";

const App = () => {
  const [_, notificationDispatch] = useContext(NotificationContext)
  const queryClient = useQueryClient();
  const result = useQuery({
    queryKey: ['anecdotes'],
    queryFn: getAnecdotes,
    retry: 1
  })

  const updateAnecdoteVoteMutation = useMutation({
    mutationFn: updateAnecdoteVote,
    onSuccess: ({content}) => {
      queryClient.invalidateQueries({queryKey: ['anecdotes']})
      notificationDispatch({type: 'DISPLAY', message: `Voted for ${content}`})
    }
  })

  const handleVote = (anecdote) => {
    updateAnecdoteVoteMutation.mutate({...anecdote, votes: anecdote.votes + 1})
  }

  if (result.isLoading) {
    return <div>Loading...</div>
  }

  if (result.isError) {
    return <div>Error!</div>
  }

  const anecdotes = result.data

  return (
    <div>
      <h3>Anecdote app</h3>
    
      <Notification />
      <AnecdoteForm />
    
      {anecdotes.map(anecdote =>
        <div key={anecdote.id}>
          <div>
            {anecdote.content}
          </div>
          <div>
            has {anecdote.votes}
            <button onClick={() => handleVote(anecdote)}>vote</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
