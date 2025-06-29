import PropTypes from "prop-types";

const LoginView = ({onLogin, username, setUsername, password, setPassword}) => {
  return (
    <div>
      <h2>Log in to application</h2>
      <form onSubmit={onLogin}>
        <div>
          username
          <input
            type="text"
            value={username}
            data-testid='username'
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div>
          password
          <input
            type="password"
            value={password}
            data-testid='password'
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

LoginView.propTypes = {
  onLogin: PropTypes.func.isRequired,
  username: PropTypes.string.isRequired,
  setUsername: PropTypes.func.isRequired,
  password: PropTypes.string.isRequired,
  setPassword: PropTypes.func.isRequired,
}

export default LoginView;