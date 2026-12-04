import { createContext, useCallback, useContext } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import apiClient from '@/services/apiClient'

const CategoryContext = createContext(null)

export function CategoryProvider({ children }) {
  const queryClient = useQueryClient()

  const {
    data: categories = [],
    isLoading: loading,
    isError,
  } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const res = await apiClient.get('/categories')
      return res.data?.data ?? []
    },
    staleTime: 60_000,
  })

  const fetchCategories = useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: ['categories'] })
  }, [queryClient])

  return (
    <CategoryContext.Provider value={{ categories, loading, isError, fetchCategories }}>
      {children}
    </CategoryContext.Provider>
  )
}

export function useCategories() {
  const ctx = useContext(CategoryContext)
  if (!ctx) throw new Error('useCategories harus dipakai di dalam CategoryProvider')
  return ctx
}
