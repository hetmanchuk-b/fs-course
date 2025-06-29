const Notification = ({notification, type}) => {
  if (!notification) return null

  return (
    <div className={type === 'success' ? 'success' : 'error'}>
      {notification}
    </div>
  );
};

export default Notification;