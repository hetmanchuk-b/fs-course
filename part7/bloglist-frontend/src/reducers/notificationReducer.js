import {createSlice} from "@reduxjs/toolkit";

const notificationSlice = createSlice({
  name: "notification",
  initialState: {message: null, type: 'success'}, // type: success | error
  reducers: {
    display(state, action) {
      state.message = action.payload.message;
      state.type = action.payload.type;
    },
    hide(state) {
      state.message = null;
    }
  }
})

export const setNotification = (message, type) => {
  return (dispatch) => {
    dispatch(notificationSlice.actions.display({message, type}));
    setTimeout(() => {
      dispatch(notificationSlice.actions.hide());
    }, 5000)
  }
}

export default notificationSlice.reducer