import AsyncStorage from '@react-native-async-storage/async-storage'
import React, { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react'
import { API_BASE_URL } from '../api/config'

const AUTH_URL = `${API_BASE_URL}/auth`
const TOKEN_KEY = '@spotvibe:user-token'
const USER_KEY = '@spotvibe:user'

export interface AuthUser {
  id: number
  username: string
  nickname?: string
  email: string
  avatarUrl?: string
}

interface RegisterData {
  username: string
  email: string
  password: string
  tosAccepted: boolean
  privacyAccepted: boolean
}

interface AuthContextValue {
  user: AuthUser | null
  isLoading: boolean
  userToken: string | null
  login: (emailOrUsername: string, password: string) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  logout: () => Promise<void>
  updateUser: (updates: Partial<AuthUser>) => void
}

interface AuthApiResponse {
  token: string
  userId: number
  username: string
  nickname?: string
  email: string
  avatarUrl?: string
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [userToken, setUserToken] = useState<string | null>(null)

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const [storedToken, storedUser] = await Promise.all([
          AsyncStorage.getItem(TOKEN_KEY),
          AsyncStorage.getItem(USER_KEY),
        ])

        if (storedToken && storedUser) {
          setUserToken(storedToken)
          setUser(JSON.parse(storedUser) as AuthUser)
        }
      } finally {
        setIsLoading(false)
      }
    }

    restoreSession()
  }, [])

  const persistSession = async (response: AuthApiResponse) => {
    const authenticatedUser: AuthUser = {
      id: response.userId,
      username: response.username,
      nickname: response.nickname,
      email: response.email,
      avatarUrl: response.avatarUrl,
    }

    await Promise.all([
      AsyncStorage.setItem(TOKEN_KEY, response.token),
      AsyncStorage.setItem(USER_KEY, JSON.stringify(authenticatedUser)),
    ])
    setUserToken(response.token)
    setUser(authenticatedUser)
  }

  const request = async (path: 'login' | 'register', body: object) => {
    const response = await fetch(`${AUTH_URL}/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })

    const payload = await response.json().catch(() => null)
    if (!response.ok) {
      throw new Error(payload?.message ?? 'Nie udało się połączyć z serwerem.')
    }

    return payload as AuthApiResponse
  }

  const login = async (emailOrUsername: string, password: string) => {
    const response = await request('login', { emailOrUsername, password })
    await persistSession(response)
  }

  const register = async (data: RegisterData) => {
    const response = await request('register', data)
    await persistSession(response)
  }

  const updateUser = (updates: Partial<AuthUser>) => {
    setUser((prev) => {
      if (!prev) return prev
      const updated = { ...prev, ...updates }
      AsyncStorage.setItem(USER_KEY, JSON.stringify(updated)).catch(() => undefined)
      return updated
    })
  }

  const logout = async () => {
    const token = userToken
    await Promise.all([
      AsyncStorage.removeItem(TOKEN_KEY),
      AsyncStorage.removeItem(USER_KEY),
    ])
    setUser(null)
    setUserToken(null)

    if (token) {
      fetch(`${AUTH_URL}/logout`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => undefined)
    }
  }

  const value = useMemo(
    () => ({ user, isLoading, userToken, login, register, logout, updateUser }),
    [user, isLoading, userToken, updateUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.')
  }
  return context
}
