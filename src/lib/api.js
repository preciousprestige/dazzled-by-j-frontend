import axios from 'axios'
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api', timeout: 15000 })
api.interceptors.response.use(res => res, err => {
  const message = err.response?.data?.error || err.message || 'Something went wrong'
  return Promise.reject(new Error(message))
})
export default api