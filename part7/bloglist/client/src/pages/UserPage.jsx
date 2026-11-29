import { Link, useParams } from 'react-router-dom'
import { Paper, List, ListItem, ListItemText } from '@mui/material'
import NotFound from '../components/NotFound'
import { useUsers } from '../hooks/useUsers'

const UserPage = () => {
  const id = useParams().id
  const { users, isPending, isError } = useUsers()

  if (isPending) {
    return <div>loading user...</div>
  }

  if (isError) {
    return <div>the user could not be loaded from the server</div>
  }

  const user = users.find(u => u.id === id)
  if (!user) {
    return <NotFound />
  }

  return (
    <div>
      <h2>{user.name}</h2>
      <Paper sx={{ padding: 2 }}>
        <h3>added blogs</h3>
        {user.blogs.length === 0 ? (
          <p>no blogs yet</p>
        ) : (
          <List>
            {user.blogs.map(blog => (
              <ListItem key={blog.id} divider>
                <ListItemText primary={<Link to={`/blogs/${blog.id}`}>{blog.title}</Link>} />
              </ListItem>
            ))}
          </List>
        )}
      </Paper>
    </div>
  )
}

export default UserPage
