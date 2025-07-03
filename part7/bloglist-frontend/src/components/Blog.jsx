import {useState} from "react";
import {commentBlog, likeBlog, removeBlog} from "../reducers/blogReducer.js";
import {useDispatch, useSelector} from "react-redux";
import {setNotification} from "../reducers/notificationReducer.js";
import {Link, useParams} from "react-router-dom";
import BlogComments from "./BlogComments.jsx";

const Blog = () => {
  const id = useParams().id
  const blogs = useSelector((state) => state.blogs);
  const blog = blogs.find((blog) => blog.id === id)
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);
  const [likeDisabled, setLikeDisabled] = useState(false)
  const [isCommentPending, setIsCommentPending] = useState(false)

  const handleRemove = async (blogId, title, author) => {
    try {
      if (confirm(`Are you sure you want to delete ${title} by ${author}?`)) {
        await dispatch(removeBlog(blogId))
        dispatch(setNotification(`Blog ${title} has been removed`, 'success'))
      }
    } catch (error) {
      console.log('Error deleting blog:', error)
      dispatch(setNotification(error.response.data.error || 'Error deleting blog', 'error'))
    }
  }

  const handleLike = async (blog) => {
    try {
      setLikeDisabled(true)
      await dispatch(likeBlog(blog.id, blog.likes))
      dispatch(setNotification(`You liked ${blog.title}`, 'success'))
    } catch (error) {
      console.log(error)
    } finally {
      setLikeDisabled(false)
    }
  }

  const handleSaveComment = async (comment) => {
    setIsCommentPending(true)
    try {
      await dispatch(commentBlog(blog.id, comment))
      dispatch(setNotification('Comment saved', 'success'))
    } catch (error) {
      console.log('Adding comment', error)
      dispatch(setNotification(error.response.data.error || 'Error saving comment', 'error'))
    } finally {
      setIsCommentPending(false)
    }
  }

  if (!blog) {
    return (
      <div className="error-state">
        <p>Blog not found</p>
      </div>
    )
  }

  return (
    <div
      className="blog-item w-full flex flex-col max-w-2xl mx-auto border border-neutral-600 rounded-sm p-4 space-y-5">
      <div className="blog-header flex flex-col md:flex-row gap-2 items-center justify-between">
        <div className="flex flex-col gap-1 leading-tight items-center md:items-start">
          <span className="text-2xl md:text-3xl font-bold text-center md:text-start">{blog.title}</span>
          <span className="font-semibold text-lg text-neutral-400">by {blog.author}</span>
        </div>
        <button
          type="button"
          onClick={() => handleLike(blog)}
          className="blog-like flex items-center gap-2 leading-none shrink-0"
          disabled={likeDisabled}
        >
          <span className="text-xs">likes: {blog.likes}</span>
          <span className="text-lg">&#9829;</span>
        </button>
      </div>
      <div className="flex justify-center gap-2">
        <a className="text-lg" href={blog.url}>{blog.url}</a>
      </div>
      <div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-2">
          <p className="text-sm font-semibold text-neutral-400">
            Added by <Link to={`/users/${blog.user.id}`}
                           className="hover:underline underline-offset-4">{blog.user.name}</Link>
          </p>
          {user.username === blog.user.username && (
            <button
              className="btn-destructive blog-remove"
              type="button"
              onClick={() => handleRemove(blog.id, blog.title, blog.author)}
            >
              Remove
            </button>
          )}
        </div>
      </div>
      <BlogComments
        comments={blog.comments}
        blogId={blog.id}
        onSaveComment={handleSaveComment}
        isPending={isCommentPending}
      />
    </div>
  )
}

export default Blog