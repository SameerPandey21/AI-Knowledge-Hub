import axios from 'axios'

export const TOKEN_STORAGE_KEY = 'ai_hub_token'
export const USER_STORAGE_KEY = 'ai_hub_user'

export const isMockApi = import.meta.env.VITE_USE_MOCK_API !== 'false'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY)

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => Promise.reject(error),
)

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status ?? null
    const message =
      error.response?.data?.message ||
      error.message ||
      'Something went wrong. Please try again.'

    if (status === 401) {
      localStorage.removeItem(TOKEN_STORAGE_KEY)
      localStorage.removeItem(USER_STORAGE_KEY)
    }

    return Promise.reject({
      message,
      status,
      data: error.response?.data ?? null,
    })
  },
)

export default apiClient
