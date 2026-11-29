import { useNavigate } from 'react-router-dom'
import BlogForm from '../components/BlogForm'
import { useBlogs } from '../hooks/useBlogs'

const NewBlogPage = () => {
  const { createBlog } = useBlogs()
  const navigate = useNavigate()

  return <BlogForm createBlog={blog => createBlog(blog, () => navigate('/'))} />
}

export default NewBlogPage
