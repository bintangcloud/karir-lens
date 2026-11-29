import { createContext, useContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import apiClient from '@/services/apiClient'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('karirlens_user') || 'null')
    } catch {
      return null
    }
  })
  const [token, setToken] = useState(() => localStorage.getItem('karirlens_token'))
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('karirlens_token')))

  const persistAuth = (nextUser, nextToken) => {
    setUser(nextUser)
    setToken(nextToken)
    if (nextToken) {
      localStorage.setItem('karirlens_token', nextToken)
      localStorage.setItem('karirlens_user', JSON.stringify(nextUser))
    } else {
      localStorage.removeItem('karirlens_token')
      localStorage.removeItem('karirlens_user')
    }
  }

  const refreshUser = async () => {
    if (!localStorage.getItem('karirlens_token')) {
      setLoading(false)
      return null
    }
    try {
      const res = await apiClient.get('/me')
      const fresh = res.data?.data ?? null
      setUser(fresh)
      localStorage.setItem('karirlens_user', JSON.stringify(fresh))
      return fresh
    } catch {
      persistAuth(null, null)
      return null
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refreshUser()
  }, [])

  const login = async (credentials) => {
    const res = await apiClient.post('/login', credentials)
    const { user: u, token: t } = res.data.data
    persistAuth(u, t)
    toast.success(`Selamat datang kembali, ${u.name}`)
    return u
  }

  const register = async (payload) => {
    const res = await apiClient.post('/register', payload)
    const { user: u, token: t } = res.data.data
    persistAuth(u, t)
    toast.success('Akun berhasil dibuat')
    return u
  }

  const logout = async () => {
    try {
      if (token) await apiClient.post('/logout')
    } catch {
      // ignore
    } finally {
      persistAuth(null, null)
      toast.success('Anda telah keluar')
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(token && user),
        isCompany: user?.role === 'company',
        isApplicant: user?.role === 'applicant',
        isAdmin: user?.role === 'admin',
        login,
        register,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth harus dipakai di dalam AuthProvider')
  return ctx
}
