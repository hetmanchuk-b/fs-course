import {useSelector} from "react-redux";
import BlogForm from "./BlogForm.jsx";
import Toggleable from "./Toggleable.jsx";
import {useRef} from "react";
import BlogSmall from "./BlogSmall.jsx";

const BlogsList = () => {
  const blogs = useSelector((state) => state.blogs);

  const blogFormRef = useRef(null)
  return (
    <div>
      <Toggleable buttonLabel='Create new blog' refs={blogFormRef}>
        <BlogForm
          toggleVisibility={() => blogFormRef.current.toggleVisibility()}
        />
      </Toggleable>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2 lg:gap-4 mt-4 items-start">
        {blogs.map(blog => (
          <BlogSmall
            key={blog.id}
            blog={blog}
          />
        ))}
      </div>
    </div>
  );
};

export default BlogsList;