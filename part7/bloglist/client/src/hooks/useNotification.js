import { useContext } from 'react'
import NotificationContext from '../contexts/NotificationContext'

let timeoutId

export const useNotificationValue = () => useContext(NotificationContext).notification

// returns a function that shows a message for five seconds
export const useNotify = () => {
  const { notificationDispatch } = useContext(NotificationContext)

  return (message, type = 'success') => {
    clearTimeout(timeoutId)
    notificationDispatch({ type: 'SHOW', payload: { message, type } })
    timeoutId = setTimeout(() => notificationDispatch({ type: 'HIDE' }), 5000)
  }
}
