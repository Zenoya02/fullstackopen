import { useParams, useNavigate } from 'react-router-dom'
import Blog from '../components/Blog'
import Comments from '../components/Comments'
import NotFound from '../components/NotFound'
import { useBlogs } from '../hooks/useBlogs'
import { useUser } from '../hooks/useUser'

const BlogPage = () => {
  const id = useParams().id
  const navigate = useNavigate()
  const user = useUser()
  const { blogs, isPending, isError, likeBlog, removeBlog, addComment } = useBlogs()

  if (isPending) {
    return <div>loading blog...</div>
  }

  if (isError) {
    return <div>the blog could not be loaded from the server</div>
  }

  const blog = blogs.find(b => b.id === id)
  if (!blog) {
    return <NotFound />
  }

  const handleRemove = blog => {
    if (window.confirm(`Remove blog ${blog.title} by ${blog.author}`)) {
      removeBlog(blog, () => navigate('/'))
    }
  }

  return (
    <div>
      <Blog blog={blog} user={user} handleLike={likeBlog} handleRemove={handleRemove} />
      <Comments comments={blog.comments} addComment={comment => addComment(blog.id, comment)} />
    </div>
  )
}

export default BlogPage
