import {useState} from "react";
import {loginUser} from "../reducers/authReducer.js";
import {setNotification} from "../reducers/notificationReducer.js";
import {useDispatch} from "react-redux";

const LoginView = () => {
  const dispatch = useDispatch();
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [isPending, setIsPending] = useState(false)

  const handleLogin = async (event) => {
    event.preventDefault()
    setIsPending(true)
    try {
      await dispatch(loginUser(username, password))
      setUsername('')
      setPassword('')
      dispatch({type: 'notification/hide'})
    } catch (error) {
      console.log('handleLogin', error)
      dispatch(setNotification('Wrong credentials', 'error'))
    } finally {
      setIsPending(false)
    }
  }

  return (
    <div className="h-screen flex items-center flex-col justify-center">
      <h2 className="text-xl lg:text-3xl mb-3 font-semibold">Log in to application</h2>
      <form onSubmit={handleLogin} className="max-w-md w-full mx-auto p-2 md:p-4 rounded-sm bg-zinc-800 space-y-3">
        <div className="flex flex-col">
          username
          <input
            type="text"
            value={username}
            data-testid='username'
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="flex flex-col">
          password
          <input
            type="password"
            value={password}
            data-testid='password'
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit" className="w-full" disabled={isPending}>Login</button>
      </form>
    </div>
  );
};

export default LoginView;