import { useState } from 'react'
import { TextField, Button, Stack } from '@mui/material'

const LoginForm = ({ handleLogin }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const onSubmit = async event => {
    event.preventDefault()
    await handleLogin(username, password)
    setUsername('')
    setPassword('')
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
