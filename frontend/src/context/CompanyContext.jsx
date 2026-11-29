import { createContext, useCallback, useContext, useState } from 'react'
import toast from 'react-hot-toast'
import apiClient from '@/services/apiClient'

const CompanyContext = createContext(null)

export function CompanyProvider({ children }) {
  const [profile, setProfile] = useState(null)
  const [overview, setOverview] = useState(null)
  const [companyJobs, setCompanyJobs] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchOverview = useCallback(async () => {
    setLoading(true)
    try {
      const res = await apiClient.get('/company/overview')
      setOverview(res.data?.data ?? null)
    } catch {
      setOverview(null)
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchProfile = useCallback(async () => {
    setLoading(true)
    try {
      const res = await apiClient.get('/company/profile')
      setProfile(res.data?.data ?? null)
    } catch {
      setProfile(null)
    } finally {
      setLoading(false)
    }
  }, [])

  const updateProfile = async (formData) => {
    const res = await apiClient.post('/company/profile', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    setProfile(res.data?.data ?? null)
    toast.success('Profil perusahaan berhasil diperbarui')
    return res.data?.data
  }

  const fetchCompanyJobs = useCallback(async () => {
    setLoading(true)
    try {
      const res = await apiClient.get('/company/jobs')
      setCompanyJobs(res.data?.data ?? [])
    } catch {
      setCompanyJobs([])
    } finally {
      setLoading(false)
    }
  }, [])

  const createJob = async (payload) => {
    const res = await apiClient.post('/company/jobs', payload)
    toast.success('Lowongan baru berhasil dipublikasikan')
    await fetchCompanyJobs()
    return res.data?.data
  }

  const updateJob = async (id, payload) => {
    const res = await apiClient.put(`/company/jobs/${id}`, payload)
    toast.success('Lowongan berhasil diperbarui')
    await fetchCompanyJobs()
    return res.data?.data
  }

  const deleteJob = async (id) => {
    await apiClient.delete(`/company/jobs/${id}`)
    toast.success('Lowongan berhasil dihapus')
    setCompanyJobs((prev) => prev.filter((j) => j.id !== id))
  }

  return (
    <CompanyContext.Provider
      value={{
        profile,
        overview,
        companyJobs,
        loading,
        fetchOverview,
        fetchProfile,
        updateProfile,
        fetchCompanyJobs,
        createJob,
        updateJob,
        deleteJob,
      }}
    >
      {children}
    </CompanyContext.Provider>
  )
}

export function useCompany() {
  const ctx = useContext(CompanyContext)
  if (!ctx) throw new Error('useCompany harus dipakai di dalam CompanyProvider')
  return ctx
}
