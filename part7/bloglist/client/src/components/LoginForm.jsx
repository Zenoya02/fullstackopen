import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TextField, Button, Stack } from '@mui/material'
import { useLogin } from '../hooks/useUser'
import { useNotify } from '../hooks/useNotification'

const LoginForm = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const login = useLogin()
  const notify = useNotify()
  const navigate = useNavigate()

  const onSubmit = async event => {
    event.preventDefault()
    try {
      await login({ username, password })
      navigate('/')
    } catch {
      notify('wrong username or password', 'error')
      setPassword('')
    }
  }

  return (
    <div>
      <h2>log in to application</h2>
      <form onSubmit={onSubmit}>
        <Stack spacing={2} sx={{ maxWidth: 300 }}>
          <TextField
            label="username"
            value={username}
            onChange={({ target }) => setUsername(target.value)}
          />
          <TextField
            label="password"
            type="password"
            value={password}
            onChange={({ target }) => setPassword(target.value)}
          />
          <div>
            <Button type="submit" variant="contained">
              login
            </Button>
          </div>
        </Stack>
      </form>
    </div>
  )
}

export default LoginForm
