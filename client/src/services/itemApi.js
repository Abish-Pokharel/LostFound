import api from './api'

export const addLostItem = async (data) => {
  try {
    const response = await api.post('/items/lost', data)
    return response.data
  } catch (e) {
    console.log('Error:', e)
  }
}

export const addFoundItem = async (data) => {
  try {
    const response = await api.post('/items/found', data)
    return response.data
  } catch (e) {
    console.log('Error:', e)
  }
}

const normalizeList = (response) => {
  if (Array.isArray(response)) return response
  if (!response) return []
  return response.data ?? response.items ?? response.lostItems ?? response.foundItems ?? response
}

export const getLostItems = async (params) => {
  try {
    const response = await api.get('/items/lost', { params })
    return normalizeList(response.data)
  } catch (e) {
    console.log('Error:', e)
  }
}

export const getFoundItems = async (params) => {
  try {
    const response = await api.get('/items/found', { params })
    return normalizeList(response.data)
  } catch (e) {
    console.log('Error:', e)
  }
}

export const searchItems = async (params) => {
  try {
    const response = await api.get('/items/search', { params })
    return response.data
  } catch (e) {
    console.log('Error:', e)
  }
}

export const matchItems = async (id) => {
  try {
    const response = await api.get(`/items/match/${id}`)
    return response.data
  } catch (e) {
    console.log('Error:', e)
  }
}

export const getPendingItems = async () => {
  try {
    const response = await api.get('/items/pending')
    return response.data
  } catch (e) {
    console.log('Error:', e)
  }
}

export const approveItem = async (type, id, data) => {
  try {
    const response = await api.put(`/items/approve/${type}/${id}`, data)
    return response.data
  } catch (e) {
    console.log('Error:', e)
  }
}

export const rejectItem = async (type, id, data) => {
  try {
    const response = await api.put(`/items/reject/${type}/${id}`, data)
    return response.data
  } catch (e) {
    console.log('Error:', e)
  }
}

export const deleteItem = async (type, id) => {
  try {
    const response = await api.delete(`/items/delete/${type}/${id}`)
    return response.data
  } catch (e) {
    console.log('Error:', e)
    throw e;
  }
}

export const claimItem = async (type, id, data) => {
  try {
    const response = await api.put(`/items/claim/${type}/${id}`, data)
    return response.data
  } catch (e) {
    console.log('Error:', e)
  }
}
