import React from 'react'
import { Alert, AlertTitle, Button } from '@mui/material'

// error boundaries still have to be class components
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught an error', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <Alert severity="error" sx={{ marginTop: 2 }}>
          <AlertTitle>Something went wrong.</AlertTitle>
          <p>{this.state.error.message}</p>
          <Button
            variant="outlined"
            color="error"
            size="small"
            onClick={() => this.setState({ hasError: false, error: null })}
          >
            try again
          </Button>
        </Alert>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
