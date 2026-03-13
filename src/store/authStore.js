import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import api from '../lib/api'
export const useAuthStore = create(persist((set, get) => ({
  token: null,
  admin: null,
  login: async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password })
    api.defaults.headers.common['Authorization'] = 'Bearer ' + data.token
    set({ token: data.token, admin: data.admin })
    return data
  },
  logout: () => {
    delete api.defaults.headers.common['Authorization']
    set({ token: null, admin: null })
  },
  init: () => {
    const token = get().token
    if (token) api.defaults.headers.common['Authorization'] = 'Bearer ' + token
  }
}), { name: 'dbj-auth' }))