import {createSlice} from "@reduxjs/toolkit";
import loginService from "../services/login";
import blogService from "../services/blogs";

const userSlice = createSlice({
  name: "user",
  initialState: null,
  reducers: {
    setUser(state, action) {
      return action.payload;
    },
    removeUser() {
      return null
    }
  }
})

export const loginUser = (username, password) => {
  return async (dispatch) => {
    const user = await loginService.login({username, password});
    window.localStorage.setItem('loggedUser', JSON.stringify(user));
    blogService.setToken(user.token)
    dispatch(userSlice.actions.setUser(user));
  }
}

export const logoutUser = () => {
  return (dispatch) => {
    window.localStorage.removeItem('loggedUser')
    blogService.setToken(null)
    dispatch(userSlice.actions.removeUser())
  }
}

export const initializeAuth = () => {
  return (dispatch) => {
    const loggedUser = localStorage.getItem('loggedUser');
    if (loggedUser) {
      const user = JSON.parse(loggedUser);
      dispatch(userSlice.actions.setUser(user));
      blogService.setToken(user.token)
    }
  }
}

export default userSlice.reducer;