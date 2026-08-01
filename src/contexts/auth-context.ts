import { createContext } from 'react'
import type { AppRole, AuthUser } from '../types'

export interface AuthContextValue {
  user: AuthUser | null
  login: (email: string, role: AppRole) => void
  signup: (name: string, email: string, role: AppRole) => void
  logout: () => void
  isAuthenticated: boolean
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)
