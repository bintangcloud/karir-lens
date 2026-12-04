import { createContext, useCallback, useContext } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import apiClient from '@/services/apiClient'
import { useAuth } from '@/context/AuthContext'

const CompanyContext = createContext(null)

export function CompanyProvider({ children }) {
  const { isAuthenticated, isCompany } = useAuth()
  const queryClient = useQueryClient()
  const enabled = Boolean(isAuthenticated && isCompany)

  const { data: overview = null, isLoading: loadingOverview } = useQuery({
    queryKey: ['company-overview'],
    queryFn: async () => (await apiClient.get('/company/overview')).data?.data ?? null,
    enabled,
  })

  const { data: profile = null, isLoading: loadingProfile } = useQuery({
    queryKey: ['company-profile'],
    queryFn: async () => (await apiClient.get('/company/profile')).data?.data ?? null,
    enabled,
  })

  const { data: companyJobs = [], isLoading: loadingJobs } = useQuery({
    queryKey: ['company-jobs'],
    queryFn: async () => (await apiClient.get('/company/jobs')).data?.data ?? [],
    enabled,
  })

  const fetchOverview = useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: ['company-overview'] })
  }, [queryClient])

  const fetchProfile = useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: ['company-profile'] })
  }, [queryClient])

  const fetchCompanyJobs = useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: ['company-jobs'] })
  }, [queryClient])

  const updateProfileMutation = useMutation({
    mutationFn: async (formData) => {
      const res = await apiClient.post('/company/profile', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      return res.data?.data ?? null
    },
    onSuccess: (updated) => {
      queryClient.setQueryData(['company-profile'], updated)
      toast.success('Profil perusahaan berhasil diperbarui')
    },
  })

  const createJobMutation = useMutation({
    mutationFn: async (payload) => (await apiClient.post('/company/jobs', payload)).data?.data,
    onSuccess: () => {
      toast.success('Lowongan baru berhasil dipublikasikan')
      queryClient.invalidateQueries({ queryKey: ['company-jobs'] })
      queryClient.invalidateQueries({ queryKey: ['company-overview'] })
      queryClient.invalidateQueries({ queryKey: ['jobs'] })
    },
  })

  const updateJobMutation = useMutation({
    mutationFn: async ({ id, payload }) =>
      (await apiClient.put(`/company/jobs/${id}`, payload)).data?.data,
    onSuccess: () => {
      toast.success('Lowongan berhasil diperbarui')
      queryClient.invalidateQueries({ queryKey: ['company-jobs'] })
      queryClient.invalidateQueries({ queryKey: ['company-overview'] })
      queryClient.invalidateQueries({ queryKey: ['jobs'] })
    },
  })

  const deleteJobMutation = useMutation({
    mutationFn: async (id) => apiClient.delete(`/company/jobs/${id}`),
    onSuccess: () => {
      toast.success('Lowongan berhasil dihapus')
      queryClient.invalidateQueries({ queryKey: ['company-jobs'] })
      queryClient.invalidateQueries({ queryKey: ['company-overview'] })
      queryClient.invalidateQueries({ queryKey: ['jobs'] })
    },
  })

  const updateProfile = (formData) => updateProfileMutation.mutateAsync(formData)
  const createJob = (payload) => createJobMutation.mutateAsync(payload)
  const updateJob = (id, payload) => updateJobMutation.mutateAsync({ id, payload })
  const deleteJob = (id) => deleteJobMutation.mutateAsync(id)

  return (
    <CompanyContext.Provider
      value={{
        profile,
        overview,
        companyJobs,
        loading: loadingOverview || loadingProfile || loadingJobs,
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