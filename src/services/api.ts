import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_ULTRON_API_URL || 'http://localhost:3030/api',
  timeout: 10000,
})

// Attach source header (browser/electron)
api.interceptors.request.use((config) => {
  const source = (window as any).ultronEnv?.source || 'browser'
  config.headers['X-Ultron-Source'] = source
  return config
})

export default api
