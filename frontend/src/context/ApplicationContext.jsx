import { createContext, useCallback, useContext, useState } from 'react'
import toast from 'react-hot-toast'
import apiClient from '@/services/apiClient'

const ApplicationContext = createContext(null)

export function ApplicationProvider({ children }) {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const fetchMyApplications = useCallback(async () => {
    setLoading(true)
    try {
      const res = await apiClient.get('/my-applications')
      setApplications(res.data?.data ?? [])
    } catch {
      setApplications([])
    } finally {
      setLoading(false)
    }
  }, [])

  const applyToJob = async (jobId, { cvFile, coverLetter }) => {
    setSubmitting(true)
    try {
      const formData = new FormData()
      formData.append('cv', cvFile)
      if (coverLetter) formData.append('cover_letter', coverLetter)

      const res = await apiClient.post(`/jobs/${jobId}/apply`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      toast.success('Lamaran terkirim dan CV selesai dipindai!')
      await fetchMyApplications()
      return res.data?.data
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal mengirim lamaran.')
      throw err
    } finally {
      setSubmitting(false)
    }
  }

  const reanalyzeCv = async (applicationId) => {
    const toastId = toast.loading('Memindai ulang kecocokan CV...')
    try {
      const res = await apiClient.post(`/applications/${applicationId}/ai-analyze`)
      const updated = res.data?.data
      setApplications((prev) => prev.map((a) => (a.id === applicationId ? updated : a)))
      toast.success('Hasil analisis CV diperbarui!', { id: toastId })
      return updated
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menganalisis CV.', { id: toastId })
      throw err
    }
  }

  const previewCheckCv = async ({ cvFile, jobId, targetRole }) => {
    setSubmitting(true)
    try {
      const formData = new FormData()
      formData.append('cv', cvFile)
      if (jobId) formData.append('job_id', jobId)
      if (targetRole) formData.append('target_role', targetRole)

      const res = await apiClient.post('/ai/check-cv', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      toast.success('Pemindaian CV selesai!')
      return res.data?.data
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal memindai CV.')
      throw err
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        loading,
        submitting,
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