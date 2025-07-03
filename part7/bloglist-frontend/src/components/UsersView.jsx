import {useEffect, useState} from "react";
import userService from "../services/users";
import {Link} from "react-router-dom";

const UsersView = () => {
  const [users, setUsers] = useState(null)
  const [loadingUsers, setLoadingUsers] = useState(true)
  const [usersError, setUsersError] = useState(false)

  useEffect(() => {
    userService.getAll()
      .then((users) => setUsers(users))
      .catch((error) => {
        console.log(error)
        setUsersError(true)
      })
      .finally(() => setLoadingUsers(false))
  }, []);

  if (loadingUsers) {
    return (
      <div>
        <p>Loading users...</p>
      </div>
    )
  }

  if (usersError) {
    return (
      <div>
        <p>Error loading users :-(</p>
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-xl lg:text-3xl mb-4 font-semibold text-center">Users</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {users.map((user) => (
          <Link
            to={`/users/${user.id}`}
            key={user.id}
            className="px-2 py-3 rounded-lg border-neutral-700 border hover:border-neutral-300 flex flex-col gap-1"
          >
            <span>
              <span className="text-sm">User:</span> <span className="font-semibold text-lg">{user.name}</span>
            </span>
            <span className="text-neutral-400 text-sm">Blogs count: {user.blogs.length}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default UsersView;