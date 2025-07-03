import {Link, useParams} from "react-router-dom";
import {useEffect, useState} from "react";

import usersService from "../services/users.js";

const SingleUserView = () => {
  const id = useParams().id
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isError, setIsError] = useState(false)

  useEffect(() => {
    usersService.getById(id)
      .then((data) => setUser(data))
      .catch((error) => {
        console.log(error)
        setIsError(true)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, []);

  if (isLoading) {
    return (
      <div className="loading-state">
        <p>Loading user...</p>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="error-state">
        <p>Error loading user :-(</p>
      </div>
    )
  }

  if (!user) return null

  return (
    <div>
      <h2 className="text-center font-semibold text-2xl lg:text-3xl mb-5">{user.name}</h2>
      {user.blogs.length > 0 ? (
        <div className="max-w-3xl mx-auto w-full">
          <h4 className="font-bold text-center md:text-start mb-2 text-lg">Added blogs:</h4>
          <ul className="space-y-2">
            {user.blogs.map((blog) => (
              <li key={blog.id} className="flex flex-col md:flex-row items-center justify-between gap-2">
                <Link to={`/blogs/${blog.id}`} className="text-lg font-medium hover:underline underline-offset-4">
                  {blog.title} <span className="text-base text-neutral-400">by {blog.author}</span>
                </Link>
                <div className="flex flex-col text-xs text-center items-center md:text-right md:items-end shrink-0">
                  <span>Likes: {blog.likes}</span>
                  <span>Comments: {blog.comments.length}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div>
          <p className="text-neutral-400 text-center px-2 py-4">This user has not added any blogs yet</p>
        </div>
      )}
    </div>
  );
};

export default SingleUserView;