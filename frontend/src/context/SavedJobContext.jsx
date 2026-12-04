import { createContext, useCallback, useContext } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import apiClient from '@/services/apiClient'
import { useAuth } from '@/context/AuthContext'

const SavedJobContext = createContext(null)

export function SavedJobProvider({ children }) {
  const { isAuthenticated, isApplicant } = useAuth()
  const queryClient = useQueryClient()

  const { data: savedJobs = [], isLoading: loading } = useQuery({
    queryKey: ['saved-jobs'],
    queryFn: async () => {
      const res = await apiClient.get('/saved-jobs')
      return res.data?.data ?? []
    },
    enabled: Boolean(isAuthenticated && isApplicant),
  })

  const fetchSavedJobs = useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: ['saved-jobs'] })
  }, [queryClient])

  const toggleMutation = useMutation({
    mutationFn: async (jobId) => {
      const res = await apiClient.post(`/saved-jobs/${jobId}`)
      return res.data?.data?.saved
    },
    onSuccess: (saved) => {
      toast.success(saved ? 'Disimpan ke daftar favorit' : 'Dihapus dari daftar tersimpan')
      queryClient.invalidateQueries({ queryKey: ['saved-jobs'] })
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || 'Gagal memperbarui simpanan.')
    },
  })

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
      return await toggleMutation.mutateAsync(jobId)
    } catch {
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