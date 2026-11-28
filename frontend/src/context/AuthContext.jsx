import { createContext, useContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api from '@/services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('karirlens_user')
      return saved ? JSON.parse(saved) : null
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
      const res = await api.get('/me')
      const freshUser = res.data?.data ?? res.data
      setUser(freshUser)
      localStorage.setItem('karirlens_user', JSON.stringify(freshUser))
      return freshUser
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
    const res = await api.post('/login', credentials)
    const payload = res.data?.data ?? res.data
    persistAuth(payload.user, payload.token)
    toast.success(`Selamat datang, ${payload.user.name}!`)
    return payload.user
  }

  const register = async (formData) => {
    const res = await api.post('/register', formData)
    const payload = res.data?.data ?? res.data
    persistAuth(payload.user, payload.token)
    toast.success('Registrasi berhasil!')
    return payload.user
  }

  const logout = async () => {
    try {
      if (token) await api.post('/logout')
    } catch {
      // ignore network error on logout
    } finally {
      persistAuth(null, null)
      toast.success('Anda telah keluar.')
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
  if (!ctx) throw new Error('useAuth harus digunakan di dalam AuthProvider')
  return ctx
}
