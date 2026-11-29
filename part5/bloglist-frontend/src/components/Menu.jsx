import { Link } from 'react-router-dom'
import { AppBar, Toolbar, Button, Typography, Box } from '@mui/material'

const Menu = ({ user, handleLogout }) => {
  const style = { '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }

  return (
    <AppBar position="static">
      <Toolbar>
        <Button color="inherit" component={Link} to="/" sx={style}>
          blogs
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
