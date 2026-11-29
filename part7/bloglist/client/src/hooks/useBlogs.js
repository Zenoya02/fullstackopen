import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import blogService from '../services/blogs'
import { useNotify } from './useNotification'

export const useBlogs = () => {
  const queryClient = useQueryClient()
  const notify = useNotify()

  const result = useQuery({
    queryKey: ['blogs'],
    queryFn: blogService.getAll,
    refetchOnWindowFocus: false
  })

  const replaceBlog = updatedBlog => {
    queryClient.setQueryData(['blogs'], blogs =>
      blogs.map(blog => (blog.id === updatedBlog.id ? updatedBlog : blog))
    )
  }

  const errorMessage = (error, fallback) =>
    (error.response && error.response.data && error.response.data.error) || fallback

  const createMutation = useMutation({
    mutationFn: blogService.create,
    onSuccess: newBlog => {
      // the new blog comes back without the user's name, so fetch the list again
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
      queryClient.invalidateQueries({ queryKey: ['users'] })
      notify(`a new blog ${newBlog.title} by ${newBlog.author} added`)
    },
    onError: error => notify(errorMessage(error, 'could not create the blog'), 'error')
  })

  const likeMutation = useMutation({
    mutationFn: blog =>
      blogService.update(blog.id, { ...blog, likes: blog.likes + 1, user: blog.user.id }),
    onSuccess: replaceBlog,
    onError: () => notify('could not like the blog', 'error')
  })

  const removeMutation = useMutation({
    mutationFn: blog => blogService.remove(blog.id),
    onSuccess: (data, blog) => {
      queryClient.setQueryData(['blogs'], blogs => blogs.filter(b => b.id !== blog.id))
      queryClient.invalidateQueries({ queryKey: ['users'] })
      notify(`removed ${blog.title}`)
    },
    onError: error => notify(errorMessage(error, 'could not remove the blog'), 'error')
  })

  const commentMutation = useMutation({
    mutationFn: ({ id, comment }) => blogService.addComment(id, comment),
    onSuccess: replaceBlog,
    onError: error => notify(errorMessage(error, 'could not add the comment'), 'error')
  })

  return {
    blogs: result.data,
    isPending: result.isPending,
    isError: result.isError,
    createBlog: (blog, onSuccess) => createMutation.mutate(blog, { onSuccess }),
    likeBlog: blog => likeMutation.mutate(blog),
    removeBlog: (blog, onSuccess) => removeMutation.mutate(blog, { onSuccess }),
    addComment: (id, comment) => commentMutation.mutate({ id, comment })
  }
}
