import { useState } from 'react'
import { TextField, Button, List, ListItem, ListItemText, Stack, Paper } from '@mui/material'

const Comments = ({ comments, addComment }) => {
  const [comment, setComment] = useState('')

  const handleSubmit = event => {
    event.preventDefault()
    addComment(comment)
    setComment('')
  }

  return (
    <Paper sx={{ marginTop: 2, padding: 2 }}>
      <h3>comments</h3>
      <form onSubmit={handleSubmit}>
        <Stack direction="row" spacing={1}>
          <TextField
            label="comment"
            size="small"
            value={comment}
            onChange={({ target }) => setComment(target.value)}
          />
          <Button type="submit" variant="contained">
            add comment
          </Button>
        </Stack>
      </form>
      {comments.length === 0 ? (
        <p>no comments yet</p>
      ) : (
        <List>
          {comments.map((comment, index) => (
            // comments have no ids and are only ever added, so the index is a stable key
            <ListItem key={index} divider>
              <ListItemText primary={comment} />
            </ListItem>
          ))}
        </List>
      )}
    </Paper>
  )
}

export default Comments
