import { useCallback, useMemo, useState } from 'react'
import { clearAuthStorage, loginRequest, registerRequest } from '../api/auth'
import { TOKEN_STORAGE_KEY, USER_STORAGE_KEY } from '../api/client'
import { AuthContext } from './authContextObject'

function readInitialUser() {
  const raw = localStorage.getItem(USER_STORAGE_KEY)
  const token = localStorage.getItem(TOKEN_STORAGE_KEY)

  if (!raw || !token) {
    return null
  }

  try {
    return JSON.parse(raw)
  } catch {
    clearAuthStorage()
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readInitialUser)
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY))

  const persistSession = useCallback((nextToken, nextUser) => {
    localStorage.setItem(TOKEN_STORAGE_KEY, nextToken)
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser))
    setToken(nextToken)
    setUser(nextUser)
  }, [])

  const login = useCallback(
    async (credentials) => {
      const data = await loginRequest(credentials)
      persistSession(data.token, data.user)
      return data.user
    },
    [persistSession],
  )

  const register = useCallback(
    async (payload) => {
      const data = await registerRequest(payload)
      persistSession(data.token, data.user)
      return data.user
    },
    [persistSession],
  )

  const logout = useCallback(() => {
    clearAuthStorage()
    setToken(null)
    setUser(null)
  }, [])

  const updateUser = useCallback((updates) => {
    setUser((current) => {
      if (!current) {
        return current
      }

      const nextUser = { ...current, ...updates }
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser))
      return nextUser
    })
  }, [])

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user && token),
      login,
      register,
      logout,
      updateUser,
    }),
    [user, token, login, register, logout, updateUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
