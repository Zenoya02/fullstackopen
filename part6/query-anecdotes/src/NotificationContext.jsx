import { createContext, useRef, useState } from 'react'

const NotificationContext = createContext()

export const NotificationContextProvider = (props) => {
  const [notification, setNotification] = useState(null)
  const timeoutRef = useRef(null)

  const notify = (message) => {
    // a new notification replaces the old one and restarts the timer
    clearTimeout(timeoutRef.current)
    setNotification(message)
    timeoutRef.current = setTimeout(() => setNotification(null), 5000)
  }

  return (
    <NotificationContext.Provider value={{ notification, notify }}>
      {props.children}
    </NotificationContext.Provider>
  )
}

export default NotificationContext
