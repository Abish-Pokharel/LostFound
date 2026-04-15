import api from './api'

export const getUsers = async () => {
  try {
    const response = await api.get('/admin/users')
    return response.data
  } catch (e) {
    console.log('Error fetching users:', e)
    throw e
  }
}
