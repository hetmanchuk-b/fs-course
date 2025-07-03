import {useEffect} from 'react'
import {useDispatch, useSelector} from "react-redux";
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";

import {initializeBlogs} from "./reducers/blogReducer.js";
import {initializeAuth} from "./reducers/authReducer.js";
import LoginView from "./components/LoginView.jsx";
import Notification from "./components/Notification.jsx";
import BlogsList from "./components/BlogsList.jsx";
import UsersView from "./components/UsersView.jsx";
import Navbar from "./components/Navbar.jsx";
import SingleUserView from "./components/SingleUserView.jsx";
import Blog from "./components/Blog.jsx";

const App = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(initializeAuth())
    dispatch(initializeBlogs())
  }, [])

  if (user === null) {
    return (
      <>
        <Notification/>
        <LoginView/>
      </>
    )
  }

  return (
    <Router>
      <div className="flex flex-col h-screen min-w-xs">
        <Navbar />
        <main className="flex-1 p-2 md:p-4">
          <Routes>
            <Route path="/" element={<BlogsList/>} />
            <Route path="/blogs/:id" element={<Blog/>} />
            <Route path="/users" element={<UsersView/>} />
            <Route path="/users/:id" element={<SingleUserView/>} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App