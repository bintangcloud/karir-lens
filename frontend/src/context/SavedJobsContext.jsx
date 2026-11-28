import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api from '@/services/api'
import { useAuth } from '@/context/AuthContext'

const SavedJobsContext = createContext(null)

export function SavedJobsProvider({ children }) {
  const { isAuthenticated, isApplicant } = useAuth()
  const [savedJobs, setSavedJobs] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchSavedJobs = useCallback(async () => {
    if (!isAuthenticated || !isApplicant) {
      setSavedJobs([])
      return
    }
    setLoading(true)
    try {
      const res = await api.get('/saved-jobs')
      setSavedJobs(res.data?.data ?? [])
    } catch {
      // handled silently on initial load
    } finally {
      setLoading(false)
    }
  }, [isAuthenticated, isApplicant])

  useEffect(() => {
    fetchSavedJobs()
  }, [fetchSavedJobs])

  const isJobSaved = (jobId) => savedJobs.some((item) => item.id === jobId)

  const toggleSaveJob = async (jobId) => {
    if (!isAuthenticated) {
      toast.error('Silakan login sebagai pelamar untuk menyimpan lowongan.')
      return false
    }
    if (!isApplicant) {
      toast.error('Fitur simpan lowongan hanya untuk akun pelamar.')
      return false
    }
    try {
      const res = await api.post(`/saved-jobs/${jobId}`)
      const saved = res.data?.data?.saved
      toast.success(saved ? 'Lowongan disimpan ke favorit.' : 'Lowongan dihapus dari favorit.')
      await fetchSavedJobs()
      return saved
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal memperbarui lowongan tersimpan.')
      return false
    }
  }

  return (
    <SavedJobsContext.Provider
      value={{ savedJobs, loading, fetchSavedJobs, isJobSaved, toggleSaveJob }}
    >
      {children}
    </SavedJobsContext.Provider>
  )
}

export function useSavedJobs() {
  const ctx = useContext(SavedJobsContext)
  if (!ctx) throw new Error('useSavedJobs harus digunakan di dalam SavedJobsProvider')
  return ctx
}
