const Notification = ({notification, type}) => {
  if (!notification) return null

  return (
    <div className={type === 'notification' ? 'notification' : 'error'}>
      {notification}
    </div>
  );
};

export default Notification;