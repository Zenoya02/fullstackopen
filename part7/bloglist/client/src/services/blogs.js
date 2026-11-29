import axios from 'axios'
import { getUser } from './persistentUser'
const baseUrl = '/api/blogs'

// the token of the logged in user is read when a request is made
const authConfig = () => {
  const user = getUser()
  return { headers: { Authorization: user ? `Bearer ${user.token}` : null } }
}

const getAll = async () => {
  const response = await axios.get(baseUrl)
  return response.data
}

const create = async newBlog => {
  const response = await axios.post(baseUrl, newBlog, authConfig())
  return response.data
}

const update = async (id, updatedBlog) => {
  const response = await axios.put(`${baseUrl}/${id}`, updatedBlog)
  return response.data
}

const remove = async id => {
  await axios.delete(`${baseUrl}/${id}`, authConfig())
}

const addComment = async (id, comment) => {
  const response = await axios.post(`${baseUrl}/${id}/comments`, { comment })
  return response.data
}

export default { getAll, create, update, remove, addComment }
