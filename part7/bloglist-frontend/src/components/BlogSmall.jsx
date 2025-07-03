import {Link} from "react-router-dom";

const BlogSmall = ({blog}) => {

  return (
    <Link
      to={`/blogs/${blog.id}`}
      className="group relative border border-neutral-600 shadow-md shadow-white/10 rounded-sm p-3 text-lg flex items-center gap-3 bg-neutral-700 transiton hover:bg-neutral-800 hover:shadow-sm"
    >
      <span className="line-clamp-3">{blog.title}</span>
      <span className="transition group-hover:translate-x-4 absolute top-1 right-6 size-2">
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl">→</span>
      </span>
    </Link>
  );
};

export default BlogSmall;