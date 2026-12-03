import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, ChevronRight, FileCheck2, MessageSquare, ShieldCheck, Upload } from 'lucide-react'
import SeoHead from '@/components/common/SeoHead'
import Reveal from '@/components/common/Reveal'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import JobCard from '@/components/jobs/JobCard'
import { useAuth } from '@/context/AuthContext'
import { useJobs } from '@/context/JobContext'

export default function HomePage() {
  const { isAuthenticated, isApplicant, isCompany, isAdmin } = useAuth()
  const { jobs, loading } = useJobs()

  return (
    <div className="bg-off-white">
      <SeoHead
        title="KarirLens — Temukan Karir yang Tepat Lebih Cepat"
        description="Temukan peluang kerja dan magang dari perusahaan terbaik, cek kecocokan CV sebelum melamar, dan terhubung langsung dengan tim HR."
      />

      {/* 1. DATANOVA AIRY HERO + SKILLINE SCROLL & FLOATING ANIMATIONS */}
      <section className="bg-linear-to-b from-teal-200 via-transparent to-white pt-32 pb-16 sm:pt-40">
        <div className="mx-auto max-w-[85rem] px-4 text-center sm:px-6 lg:px-8">
          {!isCompany && !isAdmin && (
            <Reveal animation="fade-down">
              <Link
                to="/cv-checker"
                className="mx-auto inline-flex items-center gap-2.5 rounded-xl bg-slate-50 p-1.5 pr-4 shadow-md transition duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <span className="rounded-lg bg-linear-to-r from-teal-800 to-teal-700 px-3 py-1 text-xs font-semibold text-white">
                  KarirLens CV Check
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-700">
                  Cek kecocokan CV sebelum melamar <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </Reveal>
          )}

          <Reveal animation="fade-up" delay={100}>
            <h1 className="mx-auto mt-8 max-w-4xl text-4xl font-bold tracking-tight text-balance text-slate-800 sm:text-5xl md:text-6xl lg:text-7xl">
              Temukan Karir yang Tepat, Tanpa Menebak-nebak
            </h1>
          </Reveal>

          <Reveal animation="fade-up" delay={200}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-pretty text-slate-700 sm:text-lg">
              Unggah CV PDF-mu untuk melihat skor kecocokan secara instan, temukan peluang dari perusahaan terpercaya, dan diskusikan jadwal wawancara langsung dengan tim rekrutmen.
            </p>
          </Reveal>

          <Reveal animation="fade-up" delay={300}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              {isCompany ? (
                <Link
                  to="/dashboard"
                  className="rounded-lg border-2 border-teal-800 px-6 py-2.5 text-sm font-medium text-slate-800 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-700 hover:bg-teal-700 hover:text-white"
                >
                  Buka Dashboard HR
                </Link>
              ) : isAdmin ? (
                <Link
                  to="/admin"
                  className="rounded-lg border-2 border-teal-800 px-6 py-2.5 text-sm font-medium text-slate-800 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-700 hover:bg-teal-700 hover:text-white"
                >
                  Buka Panel Admin
                </Link>
              ) : (
                <Link
                  to="/cv-checker"
                  className="rounded-lg border-2 border-teal-800 px-6 py-2.5 text-sm font-medium text-slate-800 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-700 hover:bg-teal-700 hover:text-white"
                >
                  Cek Kecocokan CV
                </Link>
              )}
              <Link
                to="/jobs"
                className="rounded-lg border border-transparent bg-teal-800 px-6 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-800/80"
              >
                Eksplor Lowongan
              </Link>
            </div>
          </Reveal>

          {/* Hero Visual Preview Frame + Floating Skilline Badges */}
          <Reveal animation="zoom-in" delay={350} className="relative mx-auto mt-14 max-w-5xl text-left">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <p className="text-xs font-medium text-slate-400">Ringkasan Penilaian Kandidat</p>
                  <h3 className="text-lg font-bold text-slate-800">Frontend Developer — Studio Raka Digital</h3>
                </div>
                <span className="animate-float rounded-lg bg-teal-200 px-3.5 py-1.5 text-sm font-bold text-teal-950 shadow-xs">
                  Kecocokan 92%
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="rounded-xl bg-slate-50 p-4 transition duration-300 hover:-translate-y-1">
                  <p className="text-xs font-semibold text-slate-500">Keahlian Terdeteksi</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {['React.js', 'Tailwind CSS', 'REST API', 'Git'].map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-slate-700 shadow-xs"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-teal-800" /> {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 transition duration-300 hover:-translate-y-1">
                  <p className="text-xs font-semibold text-slate-500">Saran Peningkatan CV</p>
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-xs text-slate-600 marker:text-teal-600">
                    <li>Tambahkan tautan demo aplikasi yang sudah live.</li>
                    <li>Cantumkan hasil terukur pada proyek terakhir.</li>
                  </ul>
                </div>

                <div className="animate-float-delayed rounded-xl bg-teal-100/80 p-4 shadow-xs">
                  <p className="text-xs font-semibold text-teal-950">Pesan Langsung dari HR</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    &ldquo;Halo! Profil dan portofolio kamu sangat sesuai dengan tim kami. Apakah tersedia untuk wawancara hari Kamis?&rdquo;
                  </p>
                  <p className="mt-2 text-[11px] font-semibold text-teal-800">— Raka Pratama, Studio Raka</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. TEAL-400 FEATURE SPOTLIGHT + STAGGERED REVEAL GLASS CARDS */}
      <section className="mx-auto max-w-[85rem] px-4 py-12 sm:px-6 lg:px-8">
        <Reveal animation="fade-up">
          <div className="rounded-3xl bg-teal-400 px-6 py-14 shadow-xl lg:flex lg:items-center lg:gap-x-16 lg:px-16">
            <Reveal animation="fade-right" className="max-w-lg">
              <h2 className="text-2xl font-bold text-balance text-slate-800 md:text-3xl md:leading-tight">
                Ubah CV PDF-mu menjadi keunggulan nyata sebelum melamar
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                Tidak perlu lagi mengirim puluhan lamaran tanpa tahu apa yang kurang. Pindai CV-mu terhadap persyaratan posisi incaran dalam hitungan detik.
              </p>
              <div className="mt-7">
                <Link
                  to={isCompany ? '/dashboard/jobs' : isAdmin ? '/admin' : '/cv-checker'}
                  className="inline-flex items-center gap-2 rounded-lg bg-teal-50 py-2.5 pr-4 pl-5 text-sm font-medium text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-50/80"
                >
                  {isCompany ? 'Kelola Lowongan Anda' : isAdmin ? 'Buka Panel Admin' : 'Cek CV Sekarang'}{' '}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <div className="mt-10 flex flex-1 flex-col gap-4 lg:mt-0">
              <Reveal animation="fade-left" delay={100} className="w-full sm:w-3/4 sm:self-start">
                <div className="rounded-xl bg-white/60 p-4 shadow-lg ring-1 ring-white/40 backdrop-blur-xl transition duration-300 hover:-translate-y-1">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-800 text-white">
                      <Upload className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">1. Unggah CV PDF</p>
                      <p className="text-xs text-slate-600">Pilih file CV PDF dan posisi yang ingin dituju.</p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal animation="fade-left" delay={250} className="w-full sm:w-3/4 sm:self-center">
                <div className="rounded-xl bg-white/60 p-4 shadow-lg ring-1 ring-white/40 backdrop-blur-xl transition duration-300 hover:-translate-y-1">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-800 text-white">
                      <FileCheck2 className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">2. Pemindaian Kecocokan Otomatis</p>
                      <p className="text-xs text-slate-600">Lihat persentase skor, keahlian cocok, &amp; gap skill.</p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal animation="fade-left" delay={400} className="w-full sm:w-3/4 sm:self-end">
                <div className="rounded-xl bg-white/60 p-4 shadow-lg ring-1 ring-white/40 backdrop-blur-xl transition duration-300 hover:-translate-y-1">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-800 text-white">
                      <MessageSquare className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">3. Lamar &amp; Diskusi Langsung</p>
                      <p className="text-xs text-slate-600">Kirim lamaran dan koordinasi wawancara langsung dengan HR.</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. WHY CHOOSE KARIRLENS — DASHED BORDER GRID */}
      <section className="mx-auto max-w-[85rem] px-4 py-14 sm:px-6 lg:px-8">
        <Reveal animation="fade-up">
          <div className="grid grid-cols-1 md:grid-cols-3">
            <div className="border-b border-dashed border-slate-400 p-6 md:col-span-2 md:border-r md:p-8">
              <h2 className="text-2xl font-semibold text-balance text-slate-800 md:text-3xl">
                Mengapa kandidat &amp; tim rekrutmen memilih KarirLens?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
                Satu ruang kerja yang terstruktur untuk menyaring kandidat lebih cepat sekaligus memberi transparansi penuh bagi setiap pelamar.
              </p>
            </div>

            <div className="group border-b border-dashed border-slate-400 p-6 md:p-8">
              <FileCheck2 className="h-6 w-6 text-teal-800" />
              <h3 className="mt-4 text-lg font-semibold text-slate-800 transition-transform duration-200 group-hover:translate-x-1.5">
                Evaluasi CV Transparan
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Pelamar menerima umpan balik konkret sebelum dan sesudah mengirim lamaran.
              </p>
            </div>

            <div className="group border-b border-dashed border-slate-400 p-6 md:border-r md:border-b-0 md:p-8">
              <ShieldCheck className="h-6 w-6 text-teal-800" />
              <h3 className="mt-4 text-lg font-semibold text-slate-800 transition-transform duration-200 group-hover:translate-x-1.5">
                Ruang Rekrutmen Terisolasi
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Setiap perusahaan mengelola lowongan dan data CV kandidatnya secara privat dan aman.
              </p>
            </div>

            <div className="group border-b border-dashed border-slate-400 p-6 md:border-r md:border-b-0 md:p-8">
              <MessageSquare className="h-6 w-6 text-teal-800" />
              <h3 className="mt-4 text-lg font-semibold text-slate-800 transition-transform duration-200 group-hover:translate-x-1.5">
                Komunikasi Tanpa Jeda
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Tanya jawab dan penjadwalan wawancara berlangsung langsung di tiap lamaran.
              </p>
            </div>

            <div className="flex flex-col justify-center p-6 md:p-8">
              {isApplicant ? (
                <>
                  <p className="text-sm font-medium text-slate-600">Pantau progres lamaran &amp; pesan dari HR.</p>
                  <Link
                    to="/my-applications"
                    className="mt-3 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-teal-800 hover:underline"
                  >
                    Lihat Lamaran Saya <ArrowRight className="h-4 w-4" />
                  </Link>
                </>
              ) : isCompany ? (
                <>
                  <p className="text-sm font-medium text-slate-600">Kelola lowongan dan tinjau kandidat terbaik tim Anda.</p>
                  <Link
                    to="/dashboard"
                    className="mt-3 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-teal-800 hover:underline"
                  >
                    Buka Dashboard HR <ArrowRight className="h-4 w-4" />
                  </Link>
                </>
              ) : isAdmin ? (
                <>
                  <p className="text-sm font-medium text-slate-600">Kelola kategori, pengguna, dan moderasi platform.</p>
                  <Link
                    to="/admin"
                    className="mt-3 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-teal-800 hover:underline"
                  >
                    Buka Panel Admin <ArrowRight className="h-4 w-4" />
                  </Link>
                </>
              ) : (
                <>
                  <p className="text-sm font-medium text-slate-600">Siap membuka lowongan untuk tim Anda?</p>
                  <Link
                    to="/register"
                    className="mt-3 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-teal-800 hover:underline"
                  >
                    Daftar Sebagai Perusahaan <ArrowRight className="h-4 w-4" />
                  </Link>
                </>
              )}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. LATEST JOBS */}
      <section className="mx-auto max-w-[85rem] px-4 py-12 sm:px-6 lg:px-8">
        <Reveal animation="fade-up">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-semibold text-slate-800 md:text-3xl">Lowongan Terbaru</h2>
              <p className="mt-1 text-sm text-slate-600">Peluang aktif yang baru dipublikasikan oleh tim rekrutmen.</p>
            </div>
            <Link to="/jobs" className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:underline">
              Lihat Semua Lowongan <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-8">
          {loading ? (
            <LoadingSpinner label="Memuat lowongan terbaru..." />
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {jobs.slice(0, 6).map((job, idx) => (
                <Reveal key={job.id} animation="fade-up" delay={idx * 80}>
                  <JobCard job={job} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. BOTTOM CTA — hanya tampil untuk pengunjung yang belum login */}
      {!isAuthenticated && (
        <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <Reveal animation="zoom-in">
            <h2 className="text-3xl font-bold text-balance text-slate-800 sm:text-5xl">
              Siap melangkah ke karir berikutnya?
            </h2>
            <p className="mt-4 text-base text-slate-600">
              Buat akun pelamar untuk mulai memindai CV-mu, atau buka ruang rekrutmen perusahaan Anda hari ini.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/register"
                className="rounded-lg bg-teal-800 px-6 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-800/80"
              >
                Buat Akun Sekarang
              </Link>
              <Link
                to="/jobs"
                className="rounded-lg border-2 border-teal-800 px-6 py-2.5 text-sm font-medium text-slate-800 transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-700 hover:text-white"
              >
                Jelajahi Lowongan
              </Link>
            </div>
          </Reveal>
        </section>
      )}
    </div>
  )
}
