import {useSelector} from "react-redux";

const Notification = () => {
  const notification = useSelector((state) => state.notification)

  if (!notification.message) return null

  return (
    <div className={`fixed bottom-2 inset-x-4 ${notification.type === 'success' ? 'success' : 'error'}`}>
      {notification.message}
    </div>
  );
};

export default Notification;