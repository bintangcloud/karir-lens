import { createContext, useCallback, useContext } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import apiClient from '@/services/apiClient'
import { useAuth } from '@/context/AuthContext'

const ApplicantProfileContext = createContext(null)

export function ApplicantProfileProvider({ children }) {
  const { isAuthenticated, isApplicant, refreshUser } = useAuth()
  const queryClient = useQueryClient()

  const { data: profileData = null, isLoading: loading } = useQuery({
    queryKey: ['applicant-profile'],
    queryFn: async () => {
      const res = await apiClient.get('/applicant/profile')
      return res.data?.data ?? null
    },
    enabled: Boolean(isAuthenticated && isApplicant),
  })

  const fetchApplicantProfile = useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: ['applicant-profile'] })
  }, [queryClient])

  const updateMutation = useMutation({
    mutationFn: async (formData) => {
      const res = await apiClient.post('/applicant/profile', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      return res.data?.data ?? null
    },
    onSuccess: async (updated) => {
      queryClient.setQueryData(['applicant-profile'], updated)
      await refreshUser()
      toast.success('Profil pelamar berhasil diperbarui!')
    },
  })

  const updateApplicantProfile = (formData) => updateMutation.mutateAsync(formData)

  return (
    <ApplicantProfileContext.Provider
      value={{
        profileData,
        loading,
        saving: updateMutation.isPending,
        fetchApplicantProfile,
        updateApplicantProfile,
      }}
    >
      {children}
    </ApplicantProfileContext.Provider>
  )
}

export function useApplicantProfile() {
  const ctx = useContext(ApplicantProfileContext)
  if (!ctx) {
    throw new Error('useApplicantProfile harus dipakai di dalam ApplicantProfileProvider')
  }
  return ctx
}