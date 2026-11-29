import { Card, CardContent, CardActions, Typography, Button, Link } from '@mui/material'

const Blog = ({ blog, user, handleLike, handleRemove }) => {
  // the blogs have not been fetched yet, e.g. after a page reload
  if (!blog) {
    return null
  }

  // only the user who added the blog can remove it
  const isCreator = user && blog.user && blog.user.username === user.username

  return (
    <Card sx={{ marginTop: 2 }}>
      <CardContent>
        <Typography variant="h5" component="h2">
          {blog.title} by {blog.author}
        </Typography>
        <Typography sx={{ marginTop: 1 }}>
          <Link href={blog.url}>{blog.url}</Link>
        </Typography>
        <Typography sx={{ marginTop: 1 }}>likes {blog.likes}</Typography>
        <Typography color="text.secondary">added by {blog.user && blog.user.name}</Typography>
      </CardContent>
      {user && (
        <CardActions>
          <Button variant="contained" size="small" onClick={() => handleLike(blog)}>
            like
          </Button>
          {isCreator && (
            <Button variant="outlined" color="error" size="small" onClick={() => handleRemove(blog)}>
              delete
            </Button>
          )}
        </CardActions>
      )}
    </Card>
  )
}

export default Blog
