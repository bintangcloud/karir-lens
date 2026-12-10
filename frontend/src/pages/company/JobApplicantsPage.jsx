import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  ArrowLeft,
  ExternalLink,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  User,
  X,
} from 'lucide-react'
import toast from 'react-hot-toast'
import apiClient, { getStorageUrl } from '@/services/apiClient'
import SeoHead from '@/components/common/SeoHead'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import EmptyState from '@/components/common/EmptyState'
import StatusBadge from '@/components/common/StatusBadge'
import Pagination from '@/components/common/Pagination'
import ApplicationChatModal from '@/components/common/ApplicationChatModal'
import AiResultCard from '@/components/ai/AiResultCard'

const PER_PAGE = 5

export default function JobApplicantsPage() {
  const { id } = useParams()
  const queryClient = useQueryClient()
  const [chatApp, setChatApp] = useState(null)
  const [profileApp, setProfileApp] = useState(null)
  const [page, setPage] = useState(1)

  const { data, isLoading } = useQuery({
    queryKey: ['job-applicants', id],
    queryFn: async () => {
      const res = await apiClient.get(`/company/jobs/${id}/applications`)
      return res.data?.data ?? { job: null, applications: [] }
    },
  })

  const job = data?.job ?? null
  const applications = data?.applications ?? []
  const lastPage = Math.max(1, Math.ceil(applications.length / PER_PAGE))
  const safePage = Math.min(page, lastPage)
  const paginatedApps = applications.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE)

  const statusMutation = useMutation({
    mutationFn: async ({ appId, status }) =>
      (await apiClient.patch(`/company/applications/${appId}/status`, { status })).data?.data,
    onSuccess: () => {
      toast.success('Status kandidat diperbarui')
      queryClient.invalidateQueries({ queryKey: ['job-applicants', id] })
      queryClient.invalidateQueries({ queryKey: ['company-overview'] })
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || 'Gagal memperbarui status.')
    },
  })

  const handleReanalyze = async (appId) => {
    const tid = toast.loading('Menganalisis CV kandidat...')

    try {
      await apiClient.post(`/applications/${appId}/ai-analyze`)
      queryClient.invalidateQueries({ queryKey: ['job-applicants', id] })
      toast.success('Analisis CV selesai', { id: tid })
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menganalisis CV.', { id: tid })
    }
  }

  if (isLoading) {
    return <LoadingSpinner label="Memuat daftar pelamar..." />
  }

  const selectedProfile = profileApp?.user?.applicant_profile
  const selectedSkills = (selectedProfile?.skills || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)

  return (
    <div className="space-y-6">
      <SeoHead title={`Pelamar: ${job?.title || 'Lowongan'}`} />

      <div>
        <Link
          to="/dashboard/jobs"
          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-teal-800"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Kelola Lowongan
        </Link>

        <h1 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">
          Pelamar — {job?.title || `#${id}`}
        </h1>

        <p className="mt-1 text-sm text-slate-600">
          Diurutkan otomatis dari tingkat kecocokan CV tertinggi.
        </p>
      </div>

      {applications.length === 0 ? (
        <EmptyState
          title="Belum ada pelamar"
          description="Kandidat yang melamar pada posisi ini akan muncul di sini."
        />
      ) : (
        <>
          <div className="space-y-5">
            {paginatedApps.map((app) => {
              const avatarUrl = getStorageUrl(app.user?.avatar)
              const profile = app.user?.applicant_profile
              const unread = app.unread_messages_count ?? 0
              const skillList = (profile?.skills || '')
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean)

              return (
                <div
                  key={app.id}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      {avatarUrl ? (
                        <img
                          src={avatarUrl}
                          alt={app.user?.name}
                          className="h-12 w-12 shrink-0 rounded-full border border-slate-200 object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-800">
                          <User className="h-5 w-5" />
                        </div>
                      )}

                      <div>
                        <button
                          type="button"
                          onClick={() => setProfileApp(app)}
                          className="text-left text-base font-bold text-slate-800 transition hover:text-teal-800 hover:underline"
                        >
                          {app.user?.name}
                        </button>

                        {profile?.headline && (
                          <p className="text-xs font-semibold text-teal-800">
                            {profile.headline}
                          </p>
                        )}

                        <p className="text-xs text-slate-500">
                          {app.user?.email}
                        </p>

                        {profile && (
                          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
                            {profile.location && (
                              <span className="inline-flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {profile.location}
                              </span>
                            )}

                            {profile.phone && (
                              <span className="inline-flex items-center gap-1">
                                <Phone className="h-3 w-3" />
                                {profile.phone}
                              </span>
                            )}

                            {profile.education && (
                              <span className="inline-flex items-center gap-1">
                                <GraduationCap className="h-3 w-3" />
                                {profile.education}
                              </span>
                            )}

                            {profile.linkedin_url && (
                              <a
                                href={profile.linkedin_url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 font-semibold text-teal-800 hover:underline"
                              >
                                <Globe className="h-3 w-3" />
                                LinkedIn
                              </a>
                            )}

                            {profile.portfolio_url && (
                              <a
                                href={profile.portfolio_url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 font-semibold text-teal-800 hover:underline"
                              >
                                <ExternalLink className="h-3 w-3" />
                                Portofolio
                              </a>
                            )}
                          </div>
                        )}

                        {skillList.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {skillList.slice(0, 6).map((skill, idx) => (
                              <span
                                key={idx}
                                className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-medium text-teal-900"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}

                        {app.cover_letter && (
                          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-600">
                            &ldquo;{app.cover_letter}&rdquo;
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge status={app.status} />

                      <select
                        value={app.status}
                        onChange={(e) =>
                          statusMutation.mutate({
                            appId: app.id,
                            status: e.target.value,
                          })
                        }
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 focus:border-teal-800 focus:outline-none"
                      >
                        <option value="pending">Menunggu</option>
                        <option value="reviewed">Ditinjau</option>
                        <option value="interview">Wawancara</option>
                        <option value="accepted">Diterima</option>
                        <option value="rejected">Belum Cocok</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => setProfileApp(app)}
                        className="inline-flex items-center gap-1 rounded-lg border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-900 hover:bg-teal-100"
                      >
                        <User className="h-3.5 w-3.5" />
                        Lihat Profil
                      </button>

                      {app.cv_path && (
                        <a
                          href={getStorageUrl(app.cv_path)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          CV PDF
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setChatApp(app)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-teal-800 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-teal-800/80"
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                        Chat Kandidat

                        {unread > 0 && (
                          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1.5 text-[10px] font-bold text-white">
                            {unread}
                          </span>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="mt-4">
                    <AiResultCard
                      application={app}
                      onReanalyze={handleReanalyze}
                      showFeedback={false}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          <Pagination
            currentPage={safePage}
            lastPage={lastPage}
            onPageChange={(nextPage) => {
              setPage(nextPage)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          />
        </>
      )}

      {profileApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-dashed border-slate-200 pb-4">
              <div className="flex items-center gap-3.5">
                {getStorageUrl(profileApp.user?.avatar) ? (
                  <img
                    src={getStorageUrl(profileApp.user?.avatar)}
                    alt={profileApp.user?.name}
                    className="h-16 w-16 rounded-full border-2 border-teal-200 object-cover"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-100 text-teal-800">
                    <User className="h-7 w-7" />
                  </div>
                )}
                <div>
                  <h3 className="text-lg font-bold text-slate-800">{profileApp.user?.name}</h3>
                  <p className="text-xs font-semibold text-teal-800">
                    {selectedProfile?.headline || 'Pelamar KarirLens'}
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-500">
                    <Mail className="h-3 w-3" /> {profileApp.user?.email}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setProfileApp(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-sm">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-[11px] font-semibold uppercase text-slate-400">Domisili</p>
                  <p className="mt-0.5 text-xs font-medium text-slate-700">
                    {selectedProfile?.location || '-'}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-[11px] font-semibold uppercase text-slate-400">Nomor HP / WA</p>
                  <p className="mt-0.5 text-xs font-medium text-slate-700">
                    {selectedProfile?.phone || '-'}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3 sm:col-span-2">
                  <p className="text-[11px] font-semibold uppercase text-slate-400">Pendidikan Terakhir</p>
                  <p className="mt-0.5 text-xs font-medium text-slate-700">
                    {selectedProfile?.education || '-'}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-700">Ringkasan Diri (Bio)</p>
                <p className="mt-1 whitespace-pre-line rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
                  {selectedProfile?.bio || 'Pelamar belum mengisi ringkasan diri.'}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-700">Keahlian Utama</p>
                {selectedSkills.length > 0 ? (
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {selectedSkills.map((s, idx) => (
                      <span
                        key={idx}
                        className="rounded-full bg-teal-100 px-3 py-1 text-xs font-medium text-teal-950"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="mt-1 text-xs text-slate-400">Belum mencantumkan keahlian.</p>
                )}
              </div>

              <div className="flex flex-wrap gap-2 border-t border-dashed border-slate-200 pt-4">
                {selectedProfile?.linkedin_url && (
                  <a
                    href={selectedProfile.linkedin_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-teal-800 hover:bg-teal-50"
                  >
                    <Globe className="h-3.5 w-3.5" /> Buka LinkedIn
                  </a>
                )}
                {selectedProfile?.portfolio_url && (
                  <a
                    href={selectedProfile.portfolio_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-teal-800 hover:bg-teal-50"
                  >
                    <ExternalLink className="h-3.5 w-3.5" /> Buka Portofolio
                  </a>
                )}
                {profileApp.cv_path && (
                  <a
                    href={getStorageUrl(profileApp.cv_path)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-teal-800 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800/80"
                  >
                    Buka CV PDF <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {chatApp && (
        <ApplicationChatModal
          application={chatApp}
          onClose={() => {
            setChatApp(null)
            queryClient.invalidateQueries({ queryKey: ['job-applicants', id] })
          }}
        />
      )}
    </div>
  )
}
