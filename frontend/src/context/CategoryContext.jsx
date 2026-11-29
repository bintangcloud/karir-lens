import { createContext, useContext, useEffect, useState } from 'react'
import apiClient from '@/services/apiClient'

const CategoryContext = createContext(null)

export function CategoryProvider({ children }) {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchCategories = async () => {
    setLoading(true)
    try {
      const res = await apiClient.get('/categories')
      setCategories(res.data?.data ?? [])
    } catch {
      setCategories([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  return (
    <CategoryContext.Provider value={{ categories, loading, fetchCategories }}>
      {children}
    </CategoryContext.Provider>
  )
}

export function useCategories() {
  const ctx = useContext(CategoryContext)
  if (!ctx) throw new Error('useCategories harus dipakai di dalam CategoryProvider')
  return ctx
}
