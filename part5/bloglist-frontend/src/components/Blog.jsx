import {useState} from "react";

const Blog = ({ blog, onRemove, onLike, user }) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  return (
    <div style={blogStyle} className="blog-item">
      <div className="blog-header">
        {blog.title}
        <button
          className="blog-toggle"
          data-testid={`toggle ${blog.title}`}
          onClick={() => setIsExpanded((prev) => !prev)}
        >
          {isExpanded ? 'Collapse' : 'Expand'}
        </button>
      </div>
      {isExpanded && (
        <div className="blog-content">
          <a href={blog.url}>{blog.url}</a> <br/>
          <div>
            likes: {blog.likes}
            <button
              type="button"
              onClick={() => onLike(blog)}
              className="blog-like"
            >
              like
              &#9829;
            </button>
          </div>
          by {blog.author} <br/>
          {user.username === blog.user.username && (
            <button
              className="btn-destructive blog-remove"
              type="button"
              onClick={() => onRemove(blog.id, blog.title, blog.author)}
            >
              Remove
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default Blog