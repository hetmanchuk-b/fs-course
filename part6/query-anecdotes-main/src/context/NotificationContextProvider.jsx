import {useReducer} from "react";
import NotificationContext from "./NotificationContext.jsx";
import {notificationReducer} from "./notification-reducer.js";
import PropTypes from "prop-types";

export const NotificationContextProvider = ({children}) => {
  const [notification, notificationDispatch] = useReducer(notificationReducer, null)
  if (notification) {
    setTimeout(() => {
      notificationDispatch({type: 'HIDE'})
    }, 5000)
  }

  return (
    <NotificationContext.Provider value={[notification, notificationDispatch]}>
      {children}
    </NotificationContext.Provider>
  )
}

NotificationContextProvider.propTypes = {
  children: PropTypes.node.isRequired,
}