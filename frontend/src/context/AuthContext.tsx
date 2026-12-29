import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import {
  clearAuth,
  getMe,
  login as loginRequest,
  logout as logoutRequest,
  register as registerRequest,
  saveAuth,
} from '../services/authService'
import type { User } from '../types/user'
import { AuthContext } from './authContextDefinition'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadUser = async () => {
      try {
        const currentUser = await getMe()
        setUser(currentUser)
      } catch {
        clearAuth()
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    loadUser()
  }, [])

  useEffect(() => {
    const handleUnauthorized = () => {
      clearAuth()
      setUser(null)
    }

    window.addEventListener('auth:unauthorized', handleUnauthorized)
    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized)
  }, [])

  const login = async (email: string, password: string) => {
    const data = await loginRequest(email, password)
    const loggedUser = saveAuth(data)
    setUser(loggedUser)
    return loggedUser
  }

  const register = async (nom: string, email: string, password: string) => {
    const data = await registerRequest(nom, email, password)
    const registeredUser = saveAuth(data)
    setUser(registeredUser)
    return registeredUser
  }

  const logout = async () => {
    try {
      await logoutRequest()
    } finally {
      clearAuth()
      setUser(null)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateUser: setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
