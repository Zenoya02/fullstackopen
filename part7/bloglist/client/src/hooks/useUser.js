import { useContext } from 'react'
import UserContext from '../contexts/UserContext'
import loginService from '../services/login'
import { saveUser, removeUser } from '../services/persistentUser'

export const useUser = () => useContext(UserContext).user

export const useLogin = () => {
  const { userDispatch } = useContext(UserContext)

  return async credentials => {
    const user = await loginService.login(credentials)
    saveUser(user)
    userDispatch({ type: 'LOGIN', payload: user })
  }
}

export const useLogout = () => {
  const { userDispatch } = useContext(UserContext)

  return () => {
    removeUser()
    userDispatch({ type: 'LOGOUT' })
  }
}
