import {useState, useEffect, useRef} from 'react'
import Blog from './components/Blog'
import blogService from './services/blogs'
import LoginView from "./components/LoginView.jsx";
import loginService from './services/login'
import BlogForm from "./components/BlogForm.jsx";
import Notification from "./components/Notification.jsx";
import Toggleable from "./components/Toggleable.jsx";

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [notification, setNotification] = useState(null)
  const [notificationType, setNotificationType] = useState('success') // success | error
  const blogFormRef = useRef()

  useEffect(() => {
    const loggedUser = window.localStorage.getItem('loggedUser')
    if (loggedUser) {
      const user = JSON.parse(loggedUser)
      setUser(user)
      blogService.setToken(user.token)
    }

    blogService.getAll().then(blogs =>
      setBlogs( blogs.sort((a, b) => b.likes - a.likes) )
    )
  }, [])

  const sortByLikes = (a, b) => b.likes - a.likes

  const handleLogout = () => {
    window.localStorage.removeItem('loggedUser')
    blogService.setToken(null)
    setUser(null)
  }

  const handleLogin = async (event) => {
    event.preventDefault()
    try {
      const user = await loginService.login({username, password})
      window.localStorage.setItem('loggedUser', JSON.stringify(user))
      blogService.setToken(user.token)
      setUser(user)
      setUsername('')
      setPassword('')
      setNotification(null)
    } catch (error) {
      console.log('handleLogin', error)
      setNotification('Wrong credentials')
      setNotificationType('error')
      setTimeout(() => {
        setNotification(null)
      }, 5000)
    }
  }

  const handleSaveBlog = async ({title, author, url}) => {
    try {
      const res = await blogService.create({title, author, url})
      setBlogs((prev) => ([...prev, res]))
      blogFormRef.current.toggleVisibility()
      setNotification(`a new blog ${res.title} by ${res.author} added!`)
      setNotificationType('success')
      setTimeout(() => {
        setNotification(null)
      }, 5000)
    } catch (error) {
      console.log('Error saving blog:', error)
      setNotification('Error saving blog')
      setNotificationType('error')
      setTimeout(() => {
        setNotification(null)
      }, 5000)
    }
  }

  const handleRemoveBlog = async (blogId, title, author) => {
    try {
      if (confirm(`Are you sure you want to delete ${title} by ${author}?`)) {
        await blogService.remove(blogId)
        setBlogs((prev) => prev.filter((b) => b.id !== blogId))
        setNotification(`Blog ${title} has been removed`)
        setNotificationType('success')
      }
    } catch (error) {
      console.log('Error deleting blog:', error)
      setNotification(error.response.data.error || 'Error deleting blog')
      setNotificationType('error')
      setTimeout(() => {
        setNotification(null)
      }, 5000)
    }
  }
  //
  // const refreshBlogs = async () => {
  //   const result = await blogService.getAll()
  //   setBlogs(result.sort(sortByLikes))
  // }

  const handleLikeBlog = async (blog) => {
    try {
      const updatedBlog = await blogService.update(blog.id, {likes: blog.likes + 1})
      const blogsCopy = blogs.concat()
      const updatedBlogs = blogsCopy
        .filter((b) => b.id !== blog.id)
        .concat(updatedBlog)
        .sort(sortByLikes)
      setBlogs(updatedBlogs)
    } catch (error) {
      console.log(error)
    }
  }

  if (user === null) {
    return (
      <>
        <Notification notification={notification} type={notificationType} />
        <LoginView
          onLogin={handleLogin}
          username={username}
          setUsername={setUsername}
          password={password}
          setPassword={setPassword}
        />
      </>
    )
  }

  return (
    <div>
      <h2>blogs</h2>
      <Notification notification={notification} type={notificationType} />
      <div>
        {user.name} logged in
        <button type="button" onClick={handleLogout}>Logout</button>
      </div>
      <Toggleable buttonLabel='Create new blog' refs={blogFormRef}>
        <BlogForm onSaveBlog={handleSaveBlog} />
      </Toggleable>
      <hr/>
      {blogs.map(blog =>
        <Blog
          key={blog.id}
          blog={blog}
          onRemove={handleRemoveBlog}
          onLike={handleLikeBlog}
          user={user}
        />
      )}
    </div>
  )
}

export default App