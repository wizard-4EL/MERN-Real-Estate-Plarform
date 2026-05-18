import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

const api = axios.create({
  baseURL: API_BASE_URL,
})

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Properties
export const getProperties = (filters) => api.get('/properties', { params: filters })
export const getProperty = (id) => api.get(`/properties/${id}`)
export const createProperty = (data) => api.post('/properties', data)
export const updateProperty = (id, data) => api.put(`/properties/${id}`, data)
export const deleteProperty = (id) => api.delete(`/properties/${id}`)
export const getNearbyProperties = (long, lat, radius) =>
  api.get(`/properties/nearby/${long}/${lat}`, { params: { radius } })

// Auth
export const register = (data) => api.post('/auth/register', data)
export const login = (data) => api.post('/auth/login', data)
export const getCurrentUser = () => api.get('/auth/me')

// Users
export const getSavedProperties = () => api.get('/users/saved')
export const saveProperty = (propertyId, notes) =>
  api.post(`/users/saved/${propertyId}`, { notes })
export const removeSavedProperty = (propertyId) =>
  api.delete(`/users/saved/${propertyId}`)
export const getUserProfile = (userId) => api.get(`/users/profile/${userId}`)
export const updateProfile = (data) => api.put('/users/profile', data)

// Agents
export const registerAsAgent = (data) => api.post('/agents/register', data)
export const getAgent = (id) => api.get(`/agents/${id}`)
export const getAllAgents = () => api.get('/agents')
export const getAgentDashboard = () => api.get('/agents/dashboard/stats')
export const updateAgentProfile = (data) => api.put('/agents/profile', data)

export default api
