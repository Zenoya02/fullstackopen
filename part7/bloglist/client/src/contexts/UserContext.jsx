import { createContext, useReducer } from 'react'
import { getUser } from '../services/persistentUser'

const userReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      return action.payload
    case 'LOGOUT':
      return null
    default:
      return state
  }
}

const UserContext = createContext()

export const UserContextProvider = props => {
  // a user saved by an earlier visit is logged in right away
  const [user, userDispatch] = useReducer(userReducer, null, () => getUser())

  return (
    <UserContext.Provider value={{ user, userDispatch }}>{props.children}</UserContext.Provider>
  )
}

export default UserContext
