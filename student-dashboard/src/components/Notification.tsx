interface NotificationProps {
  message: string
}

function Notification({ message }: NotificationProps) {
  return (
    <div className="notification" role="status">
      ✅ {message}
    </div>
  )
}

export default Notification