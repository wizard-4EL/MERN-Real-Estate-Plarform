import { create } from 'zustand'
import * as api from '../services/api'

export const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('user')) || null,
  token: localStorage.getItem('token') || null,
  isLoading: false,

  setUser: (user) => {
    localStorage.setItem('user', JSON.stringify(user))
    set({ user })
  },

  setToken: (token) => {
    localStorage.setItem('token', token)
    set({ token })
  },

  register: async (data) => {
    try {
      set({ isLoading: true })
      const res = await api.register(data)
      set({ user: res.data.user, token: res.data.token })
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      return res.data
    } catch (error) {
      throw error
    } finally {
      set({ isLoading: false })
    }
  },

  login: async (data) => {
    try {
      set({ isLoading: true })
      const res = await api.login(data)
      set({ user: res.data.user, token: res.data.token })
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      return res.data
    } catch (error) {
      throw error
    } finally {
      set({ isLoading: false })
    }
  },

  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    set({ user: null, token: null })
  },

  isAuthenticated: () => !!localStorage.getItem('token'),
}))
