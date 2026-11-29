import { Link } from 'react-router-dom'
import { Typography } from '@mui/material'

const NotFound = () => (
  <div>
    <h2>Page not found</h2>
    <Typography>
      The page you are looking for does not exist. <Link to="/">Back to the blogs</Link>
    </Typography>
  </div>
)

export default NotFound
