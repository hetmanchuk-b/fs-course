import {useMutation, useQueryClient} from "@tanstack/react-query";
import {createAnecdote} from "../requests.js";
import {useContext} from "react";
import NotificationContext from "../context/NotificationContext.jsx";

const AnecdoteForm = () => {
  const queryClient = useQueryClient();
  const [_, notificationDispatch] = useContext(NotificationContext)
  const newAnecdoteMutation = useMutation({
    mutationFn: createAnecdote,
    onSuccess: ({content}) => {
      queryClient.invalidateQueries({queryKey: ['anecdotes']})
      notificationDispatch({type: 'DISPLAY', message: `Anecdote ${content} created`})
    },
    onError: (error) => {
      notificationDispatch({type: "DISPLAY", message: error.response.data.error})
    }
  })

  const onCreate = (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value
    event.target.anecdote.value = ''
    newAnecdoteMutation.mutate({content, votes: 0})
  }

  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={onCreate}>
        <input name='anecdote' />
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm
