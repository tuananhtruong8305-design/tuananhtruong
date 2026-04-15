/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useMemo, useState } from 'react'

const AUTH_STORAGE_KEY = 'fashion-shop-user'

const ADMIN_ACCOUNT = {
  username: 'admin',
  password: 'admin123',
  fullName: 'Admin Fashion',
  role: 'admin',
}

export const AuthContext = createContext(null)

const loadUser = () => {
  const saved = localStorage.getItem(AUTH_STORAGE_KEY)
  if (!saved) {
    return null
  }

  try {
    return JSON.parse(saved)
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(loadUser)

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(currentUser))
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY)
    }
  }, [currentUser])

  const login = (username, password) => {
    if (username === ADMIN_ACCOUNT.username && password === ADMIN_ACCOUNT.password) {
      const loggedInUser = {
        username: ADMIN_ACCOUNT.username,
        fullName: ADMIN_ACCOUNT.fullName,
        role: ADMIN_ACCOUNT.role,
      }
      setCurrentUser(loggedInUser)
      return { success: true }
    }

    return { success: false, message: 'Invalid username or password' }
  }

  const logout = () => {
    setCurrentUser(null)
  }

  const value = useMemo(
    () => ({
      currentUser,
      isAuthenticated: Boolean(currentUser),
      login,
      logout,
    }),
    [currentUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
