import axios from 'axios'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
})

// attach token if present (Firebase ID token)
apiClient.interceptors.request.use(async config => {
  const token = localStorage.getItem('firebase_id_token')
  if (token) config.headers['authorization'] = `Bearer ${token}`
  return config
})

export default apiClient
