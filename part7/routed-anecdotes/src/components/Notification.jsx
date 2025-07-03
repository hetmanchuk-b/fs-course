import PropTypes from "prop-types";

const Notification = ({notification}) => {
  const style = {
    padding: '5px 15px',
    border: '1px solid #dddddd',
  }
  if (!notification) {
    return null
  }
  return (
    <div style={style}>
      {notification}
    </div>
  );
};

Notification.propTypes = {
  notification: PropTypes.string,
}

export default Notification;