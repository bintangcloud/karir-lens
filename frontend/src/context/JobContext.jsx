import { createContext, useCallback, useContext, useEffect, useState } from 'react'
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
  const [jobs, setJobs] = useState([])
  const [pagination, setPagination] = useState({ current_page: 1, last_page: 1, total: 0 })
  const [filters, setFilters] = useState(INITIAL_FILTERS)
  const [loading, setLoading] = useState(true)

  const fetchJobs = useCallback(async (activeFilters = filters) => {
    setLoading(true)
    try {
      const res = await apiClient.get('/jobs', { params: activeFilters })
      const payload = res.data?.data
      setJobs(payload?.data ?? [])
      setPagination({
        current_page: payload?.current_page ?? 1,
        last_page: payload?.last_page ?? 1,
        total: payload?.total ?? 0,
      })
    } catch {
      setJobs([])
    } finally {
      setLoading(false)
    }
  }, [filters])

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchJobs(filters)
    }, 250)
    return () => clearTimeout(timer)
  }, [filters, fetchJobs])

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
      value={{ jobs, pagination, filters, loading, updateFilter, resetFilters, fetchJobs }}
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
