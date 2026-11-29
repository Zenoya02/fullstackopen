import { Link, useNavigate } from 'react-router-dom'
import { AppBar, Toolbar, Button, Typography, Box } from '@mui/material'
import { useUser, useLogout } from '../hooks/useUser'

const Menu = () => {
  const user = useUser()
  const logout = useLogout()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const style = { '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }

  return (
    <AppBar position="static">
      <Toolbar>
        <Button color="inherit" component={Link} to="/" sx={style}>
          blogs
        </Button>
        <Button color="inherit" component={Link} to="/users" sx={style}>
          users
        </Button>
        {user && (
          <Button color="inherit" component={Link} to="/create" sx={style}>
            new blog
          </Button>
        )}
        <Box sx={{ flexGrow: 1 }} />
        {user ? (
          <>
            <Typography sx={{ marginRight: 2 }}>{user.name} logged in</Typography>
            <Button color="inherit" variant="outlined" onClick={handleLogout} sx={style}>
              logout
            </Button>
          </>
        ) : (
          <Button color="inherit" component={Link} to="/login" sx={style}>
            login
          </Button>
        )}
      </Toolbar>
    </AppBar>
  )
}

export default Menu
