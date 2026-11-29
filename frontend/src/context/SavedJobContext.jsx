import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import apiClient from '@/services/apiClient'
import { useAuth } from '@/context/AuthContext'

const SavedJobContext = createContext(null)

export function SavedJobProvider({ children }) {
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
      const res = await apiClient.get('/saved-jobs')
      setSavedJobs(res.data?.data ?? [])
    } catch {
      setSavedJobs([])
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
      toast.error('Silakan masuk sebagai pelamar untuk menyimpan lowongan.')
      return false
    }
    if (!isApplicant) {
      toast.error('Hanya akun pelamar yang dapat menyimpan lowongan.')
      return false
    }
    try {
      const res = await apiClient.post(`/saved-jobs/${jobId}`)
      const saved = res.data?.data?.saved
      toast.success(saved ? 'Disimpan ke daftar favorit' : 'Dihapus dari daftar tersimpan')
      await fetchSavedJobs()
      return saved
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal memperbarui simpanan.')
      return false
    }
  }

  return (
    <SavedJobContext.Provider value={{ savedJobs, loading, fetchSavedJobs, isJobSaved, toggleSaveJob }}>
      {children}
    </SavedJobContext.Provider>
  )
}

export function useSavedJobs() {
  const ctx = useContext(SavedJobContext)
  if (!ctx) throw new Error('useSavedJobs harus dipakai di dalam SavedJobProvider')
  return ctx
}