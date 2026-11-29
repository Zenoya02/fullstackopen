import { useContext } from 'react'
import NotificationContext from '../NotificationContext'

// returns a function that shows the given message for five seconds
const useNotify = () => useContext(NotificationContext).notify

export const useNotification = () => useContext(NotificationContext).notification

export default useNotify
