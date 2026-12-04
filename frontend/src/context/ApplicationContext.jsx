import { createContext, useCallback, useContext } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import apiClient from '@/services/apiClient'
import { useAuth } from '@/context/AuthContext'

const ApplicationContext = createContext(null)

export function ApplicationProvider({ children }) {
  const { isAuthenticated, isApplicant } = useAuth()
  const queryClient = useQueryClient()

  const { data: applications = [], isLoading: loading } = useQuery({
    queryKey: ['my-applications'],
    queryFn: async () => {
      const res = await apiClient.get('/my-applications')
      return res.data?.data ?? []
    },
    enabled: Boolean(isAuthenticated && isApplicant),
  })

  const fetchMyApplications = useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: ['my-applications'] })
  }, [queryClient])

  const applyMutation = useMutation({
    mutationFn: async ({ jobId, cvFile, coverLetter }) => {
      const formData = new FormData()
      formData.append('cv', cvFile)
      if (coverLetter) formData.append('cover_letter', coverLetter)

      const res = await apiClient.post(`/jobs/${jobId}/apply`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      return res.data?.data
    },
    onSuccess: () => {
      toast.success('Lamaran terkirim dan CV selesai dipindai!')
      queryClient.invalidateQueries({ queryKey: ['my-applications'] })
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || 'Gagal mengirim lamaran.')
    },
  })

  const previewMutation = useMutation({
    mutationFn: async ({ cvFile, jobId, targetRole }) => {
      const formData = new FormData()
      formData.append('cv', cvFile)
      if (jobId) formData.append('job_id', jobId)
      if (targetRole) formData.append('target_role', targetRole)

      const res = await apiClient.post('/ai/check-cv', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      return res.data?.data
    },
    onSuccess: () => {
      toast.success('Pemindaian CV selesai!')
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || 'Gagal memindai CV.')
    },
  })

  const applyToJob = (jobId, { cvFile, coverLetter }) =>
    applyMutation.mutateAsync({ jobId, cvFile, coverLetter })

  const previewCheckCv = ({ cvFile, jobId, targetRole }) =>
    previewMutation.mutateAsync({ cvFile, jobId, targetRole })

  const reanalyzeCv = async (applicationId) => {
    const toastId = toast.loading('Memindai ulang kecocokan CV...')
    try {
      const res = await apiClient.post(`/applications/${applicationId}/ai-analyze`)
      const updated = res.data?.data
      queryClient.setQueryData(['my-applications'], (prev = []) =>
        prev.map((a) => (a.id === applicationId ? { ...a, ...updated } : a))
      )
      toast.success('Hasil analisis CV diperbarui!', { id: toastId })
      return updated
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menganalisis CV.', { id: toastId })
      throw err
    }
  }

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        loading,
        submitting: applyMutation.isPending || previewMutation.isPending,
        fetchMyApplications,
        applyToJob,
        reanalyzeCv,
        previewCheckCv,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  )
}

export function useApplications() {
  const ctx = useContext(ApplicationContext)
  if (!ctx) throw new Error('useApplications harus dipakai di dalam ApplicationProvider')
  return ctx
}