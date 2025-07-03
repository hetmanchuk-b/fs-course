import {useState} from "react";
import PropTypes from "prop-types";
import {createBlog} from "../reducers/blogReducer.js";
import {setNotification} from "../reducers/notificationReducer.js";
import {useDispatch} from "react-redux";

const BlogForm = ({toggleVisibility}) => {
  const dispatch = useDispatch();
  const [isPending, setIsPending] = useState(false)
  const [blog, setBlog] = useState({
    title: '',
    author: '',
    url: ''
  })

  const handleSaveBlog = async (e) => {
    e.preventDefault()
    setIsPending(true)
    try {
      await dispatch(createBlog({
        title: blog.title,
        author: blog.author,
        url: blog.url
      }))
      dispatch(setNotification(`a new blog ${blog.title} by ${blog.author} added!`, 'success'))
    } catch (error) {
      console.log('Error saving blog:', error)
      dispatch(setNotification('Error saving blog', 'error'))
    } finally {
      setBlog({title: '', author: '', url: ''})
      toggleVisibility()
      setIsPending(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto bg-zinc-800 rounded-sm p-2">
      <h2 className="text-lg font-semibold">Create new</h2>
      <form onSubmit={handleSaveBlog} className="space-y-3 mt-5">
        <div className="flex flex-col">
          <label htmlFor="blog-form-title" className="text-sm font-medium text-neutral-300">title:</label>
          <input
            type="text"
            value={blog.title}
            id="blog-form-title"
            onChange={e => setBlog((prev) => ({...prev, title: e.target.value }))}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="blog-form-author" className="text-sm font-medium text-neutral-300">author:</label>
          <input
            type="text"
            value={blog.author}
            id="blog-form-author"
            onChange={e => setBlog((prev) => ({...prev, author: e.target.value }))}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="blog-form-url" className="text-sm font-medium text-neutral-300">url:</label>
          <input
            type="text"
            value={blog.url}
            id="blog-form-url"
            onChange={e => setBlog((prev) => ({...prev, url: e.target.value }))}
          />
        </div>
        <button type="submit" disabled={isPending}>Save</button>
      </form>
    </div>
  );
};

BlogForm.propTypes = {
  toggleVisibility: PropTypes.func,
}

export default BlogForm;