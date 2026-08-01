import { useEffect, useMemo, useState, type PropsWithChildren } from 'react'
import type { AppRole, AuthUser } from '../types'
import { AuthContext } from './auth-context'

const AUTH_STORAGE_KEY = 'scholarflow-auth-user'

const parseStoredUser = (): AuthUser | null => {
  if (typeof window === 'undefined') {
    return null
  }

  const stored = window.localStorage.getItem(AUTH_STORAGE_KEY)
  if (!stored) {
    return null
  }

  try {
    return JSON.parse(stored) as AuthUser
  } catch {
    return null
  }
}

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<AuthUser | null>(null)

  useEffect(() => {
    setUser(parseStoredUser())
  }, [])

  const persist = (nextUser: AuthUser | null) => {
    setUser(nextUser)

    if (nextUser) {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextUser))
      return
    }

    window.localStorage.removeItem(AUTH_STORAGE_KEY)
  }

  const login = (email: string, role: AppRole) => {
    persist({
      id: `${role}-${email}`,
      fullName: email.split('@')[0],
      email,
      role,
    })
  }

  const signup = (name: string, email: string, role: AppRole) => {
    persist({
      id: `${role}-${email}`,
      fullName: name,
      email,
      role,
    })
  }

  const logout = () => {
    persist(null)
  }

  const value = useMemo(
    () => ({
      user,
      login,
      signup,
      logout,
      isAuthenticated: Boolean(user),
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

