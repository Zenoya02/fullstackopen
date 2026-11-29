import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'

describe('<Blog />', () => {
  const blog = {
    id: '1',
    title: 'Component testing is done with react-testing-library',
    author: 'Testing Author',
    url: 'https://testing-library.com/',
    likes: 7,
    user: {
      id: '123',
      username: 'mluukkai',
      name: 'Matti Luukkainen'
    }
  }

  const creator = { username: 'mluukkai', name: 'Matti Luukkainen', token: 'token1' }
  const otherUser = { username: 'hellas', name: 'Arto Hellas', token: 'token2' }

  test('shows the blog and its likes but no buttons when not logged in', () => {
    render(<Blog blog={blog} user={null} />)

    expect(
      screen.getByText('Component testing is done with react-testing-library', { exact: false })
    ).toBeVisible()
    expect(screen.getByText('https://testing-library.com/')).toBeVisible()
    expect(screen.getByText('likes 7')).toBeVisible()
    expect(screen.queryByRole('button')).toBeNull()
  })

  test('shows only the like button to a logged in user who did not add the blog', () => {
    render(<Blog blog={blog} user={otherUser} />)

    expect(screen.getByRole('button', { name: 'like' })).toBeVisible()
    expect(screen.queryByRole('button', { name: 'delete' })).toBeNull()
  })

  test('shows the like and delete buttons to the user who added the blog', () => {
    render(<Blog blog={blog} user={creator} />)

    expect(screen.getByRole('button', { name: 'like' })).toBeVisible()
    expect(screen.getByRole('button', { name: 'delete' })).toBeVisible()
  })

  test('calls the like handler twice when like is clicked twice', async () => {
    const mockHandler = vi.fn()

    render(<Blog blog={blog} user={otherUser} handleLike={mockHandler} />)

    const user = userEvent.setup()
    const likeButton = screen.getByRole('button', { name: 'like' })
    await user.click(likeButton)
    await user.click(likeButton)

    expect(mockHandler.mock.calls).toHaveLength(2)
  })
})
