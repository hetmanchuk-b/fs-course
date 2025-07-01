export const notificationReducer = (state, action) => {
  switch (action.type) {
    case "DISPLAY":
      return action.message
    case "HIDE":
      return null
    default:
      return state
  }
}