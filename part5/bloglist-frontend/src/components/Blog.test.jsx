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

  test('renders title and author but not url or likes by default', () => {
    const { container } = render(<Blog blog={blog} />)

    const div = container.querySelector('.blog')
    expect(div).toHaveTextContent('Component testing is done with react-testing-library')
    expect(div).toHaveTextContent('Testing Author')

    expect(screen.queryByText('https://testing-library.com/')).toBeNull()
    expect(screen.queryByText('likes 7')).toBeNull()
  })

  test('shows url and likes after the view button is clicked', async () => {
    render(<Blog blog={blog} />)

    const user = userEvent.setup()
    await user.click(screen.getByText('view'))

    expect(screen.getByText('https://testing-library.com/')).toBeVisible()
    expect(screen.getByText('likes 7')).toBeVisible()
  })

  test('calls the like handler twice when like is clicked twice', async () => {
    const mockHandler = vi.fn()

    render(<Blog blog={blog} handleLike={mockHandler} />)

    const user = userEvent.setup()
    await user.click(screen.getByText('view'))

    const likeButton = screen.getByText('like')
    await user.click(likeButton)
    await user.click(likeButton)

    expect(mockHandler.mock.calls).toHaveLength(2)
  })
})
