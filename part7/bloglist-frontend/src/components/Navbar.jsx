import Notification from "./Notification.jsx";
import {logoutUser} from "../reducers/authReducer.js";
import {useDispatch, useSelector} from "react-redux";
import {Link} from "react-router-dom";

const Navbar = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);

  const handleLogout = () => {
    dispatch(logoutUser())
  }

  if (!user) {
    return null
  }

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-2 bg-neutral-800 p-2 items-center">
        <Link to='/' className="py-1 px-4 hover:bg-neutral-800 transition rounded-sm bg-neutral-900">Blogs</Link>
        <Link to='/users' className="py-1 px-4 hover:bg-neutral-800 transition rounded-sm bg-neutral-900">Users</Link>
        <span className="font-semibold md:ml-auto">{user.name} logged in</span>
        <button type="button" onClick={handleLogout}>Logout</button>
      </div>
      <Notification/>

    </div>
  );
};

export default Navbar;