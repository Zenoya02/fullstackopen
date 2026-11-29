import { Routes, Route, Navigate } from 'react-router-dom'
import { Container } from '@mui/material'
import ErrorBoundary from './components/ErrorBoundary'
import LoginForm from './components/LoginForm'
import Menu from './components/Menu'
import NotFound from './components/NotFound'
import Notification from './components/Notification'
import BlogListPage from './pages/BlogListPage'
import BlogPage from './pages/BlogPage'
import NewBlogPage from './pages/NewBlogPage'
import UserPage from './pages/UserPage'
import UsersPage from './pages/UsersPage'
import { useUser } from './hooks/useUser'

const App = () => {
  const user = useUser()

  return (
    <Container>
      <Menu />
      {/* the nav bar stays outside, so it works even if a view crashes */}
      <ErrorBoundary>
        <Notification />
        <Routes>
          <Route path="/" element={<BlogListPage />} />
          <Route path="/blogs/:id" element={<BlogPage />} />
          <Route
            path="/create"
            element={user ? <NewBlogPage /> : <Navigate replace to="/login" />}
          />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/users/:id" element={<UserPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </Container>
  )
}

export default App
