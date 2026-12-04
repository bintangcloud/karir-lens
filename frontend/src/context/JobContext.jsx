import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { keepPreviousData, useQuery, useQueryClient } from '@tanstack/react-query'
import apiClient from '@/services/apiClient'

const JobContext = createContext(null)

const INITIAL_FILTERS = {
  search: '',
  category: '',
  type: '',
  location: '',
  page: 1,
}

export function JobProvider({ children }) {
  const queryClient = useQueryClient()
  const [filters, setFilters] = useState(INITIAL_FILTERS)
  const [debouncedFilters, setDebouncedFilters] = useState(INITIAL_FILTERS)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedFilters(filters)
    }, 250)
    return () => clearTimeout(timer)
  }, [filters])

  const { data, isLoading: loading, isError, refetch } = useQuery({
    queryKey: ['jobs', debouncedFilters],
    queryFn: async () => {
      const res = await apiClient.get('/jobs', { params: debouncedFilters })
      return res.data?.data ?? { data: [], current_page: 1, last_page: 1, total: 0 }
    },
    placeholderData: keepPreviousData,
  })

  const jobs = data?.data ?? []
  const pagination = {
    current_page: data?.current_page ?? 1,
    last_page: data?.last_page ?? 1,
    total: data?.total ?? 0,
  }

  const fetchJobs = useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: ['jobs'] })
  }, [queryClient])

  const updateFilter = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      page: key === 'page' ? value : 1,
    }))
  }

  const resetFilters = () => setFilters(INITIAL_FILTERS)

  return (
    <JobContext.Provider
      value={{
        jobs,
        pagination,
        filters,
        loading,
        isError,
        refetch,
        updateFilter,
        resetFilters,
        fetchJobs,
      }}
    >
      {children}
    </JobContext.Provider>
  )
}

export function useJobs() {
  const ctx = useContext(JobContext)
  if (!ctx) throw new Error('useJobs harus dipakai di dalam JobProvider')
  return ctx
}
