import { Alert } from '@mui/material'
import { useNotificationValue } from '../hooks/useNotification'

const Notification = () => {
  const notification = useNotificationValue()

  if (notification === null) {
    return null
  }

  return (
    <Alert sx={{ marginTop: 2, marginBottom: 2 }} severity={notification.type}>
      {notification.message}
    </Alert>
  )
}

export default Notification
