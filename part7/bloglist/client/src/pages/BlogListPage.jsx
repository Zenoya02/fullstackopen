import BlogList from '../components/BlogList'
import { useBlogs } from '../hooks/useBlogs'

const BlogListPage = () => {
  const { blogs, isPending, isError } = useBlogs()

  if (isPending) {
    return <div>loading blogs...</div>
  }

  if (isError) {
    return <div>blogs could not be loaded from the server</div>
  }

  return <BlogList blogs={blogs} />
}

export default BlogListPage
