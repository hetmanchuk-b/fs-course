import {useState} from "react";
import PropTypes from "prop-types";

const BlogForm = ({onSaveBlog}) => {
  const [blog, setBlog] = useState({
    title: '',
    author: '',
    url: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    await onSaveBlog(blog)
    setBlog({title: '', author: '', url: ''})
  }

  return (
    <>
      <h2>Create new</h2>
      <form onSubmit={handleSubmit}>
        <div>
          title:
          <input
            type="text"
            value={blog.title}
            id="blog-form-title"
            onChange={e => setBlog((prev) => ({...prev, title: e.target.value }))}
          />
        </div>
        <div>
          author:
          <input
            type="text"
            value={blog.author}
            id="blog-form-author"
            onChange={e => setBlog((prev) => ({...prev, author: e.target.value }))}
          />
        </div>
        <div>
          url:
          <input
            type="text"
            value={blog.url}
            id="blog-form-url"
            onChange={e => setBlog((prev) => ({...prev, url: e.target.value }))}
          />
        </div>
        <button type="submit">Save</button>
      </form>
    </>
  );
};

BlogForm.propTypes = {
  onSaveBlog: PropTypes.func.isRequired,
}

export default BlogForm;