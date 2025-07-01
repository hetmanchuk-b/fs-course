import {createSlice} from "@reduxjs/toolkit";

const notificationSlice = createSlice({
  name: "notification",
  initialState: {message: ''},
  reducers: {
    display(state, action) {
      state.message = action.payload
    },
    clear(state) {
      state.message = ''
    }
  }
})

export const setNotification = (message, timeInSeconds) => {
  return (dispatch) => {
    dispatch(notificationSlice.actions.display(message))
    setTimeout(() => {
      dispatch(notificationSlice.actions.clear())
    }, timeInSeconds * 1000)
  }
}

export default notificationSlice.reducer