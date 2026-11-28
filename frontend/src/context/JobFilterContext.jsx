import { createContext, useContext, useState } from 'react'

const JobFilterContext = createContext(null)

const INITIAL_FILTERS = {
  search: '',
  category: '',
  type: '',
  location: '',
  page: 1,
}

export function JobFilterProvider({ children }) {
  const [filters, setFilters] = useState(INITIAL_FILTERS)

  const updateFilter = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      page: key === 'page' ? value : 1,
    }))
  }

  const resetFilters = () => setFilters(INITIAL_FILTERS)

  return (
    <JobFilterContext.Provider value={{ filters, setFilters, updateFilter, resetFilters }}>
      {children}
    </JobFilterContext.Provider>
  )
}

export function useJobFilter() {
  const ctx = useContext(JobFilterContext)
  if (!ctx) throw new Error('useJobFilter harus digunakan di dalam JobFilterProvider')
  return ctx
}
