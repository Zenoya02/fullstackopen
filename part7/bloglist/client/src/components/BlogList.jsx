import { Link } from 'react-router-dom'
import { Paper, List, ListItem, ListItemText } from '@mui/material'

const BlogList = ({ blogs }) => {
  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes)

  return (
    <div>
      <h2>blogs</h2>
      <Paper>
        <List>
          {sortedBlogs.map(blog => (
            <ListItem key={blog.id} className="blog" divider>
              <ListItemText
                primary={<Link to={`/blogs/${blog.id}`}>{blog.title}</Link>}
                secondary={`${blog.author}, ${blog.likes} likes`}
              />
            </ListItem>
          ))}
        </List>
      </Paper>
    </div>
  )
}

export default BlogList
