import { useEffect, useRef, useState } from 'react'
import { Send, X } from 'lucide-react'
import toast from 'react-hot-toast'
import apiClient from '@/services/apiClient'
import { useAuth } from '@/context/AuthContext'

export default function ApplicationChatModal({ application, onClose }) {
  const { user } = useAuth()
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const bottomRef = useRef(null)

  const fetchMessages = async () => {
    try {
      const res = await apiClient.get(`/applications/${application.id}/messages`)
      setMessages(res.data?.data ?? [])
    } catch {
      // silent during background poll
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMessages()
    const timer = setInterval(fetchMessages, 4000)
    return () => clearInterval(timer)
  }, [application.id])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length])

  const handleSend = async (e) => {
    e.preventDefault()
    if (!text.trim()) return
    setSending(true)
    try {
      const res = await apiClient.post(`/applications/${application.id}/messages`, {
        message: text.trim(),
      })
      setMessages((prev) => [...prev, res.data.data])
      setText('')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal mengirim pesan.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
      <div className="flex h-[540px] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 bg-teal-100/70 px-5 py-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              Diskusi Lamaran — {application.job?.title || 'Lowongan'}
            </h3>
            <p className="text-xs text-slate-600">
              {user?.role === 'company'
                ? `Kandidat: ${application.user?.name || '-'}`
                : `Tim Rekrutmen ${application.job?.company?.name || ''}`}
            </p>
          </div>
          <button onClick={onClose} className="rounded-lg p-1.5 text-slate-500 hover:bg-white">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto bg-off-white px-5 py-4">
          {loading ? (
            <p className="py-10 text-center text-xs text-slate-400">Memuat percakapan...</p>
          ) : messages.length === 0 ? (
            <p className="py-10 text-center text-xs text-slate-500">
              Belum ada pesan. Mulai percakapan untuk koordinasi seleksi atau jadwal wawancara.
            </p>
          ) : (
            messages.map((m) => {
              const isMine = m.sender_id === user?.id
              return (
                <div key={m.id} className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}>
                  <span className="mb-1 text-[11px] font-medium text-slate-400">
                    {isMine ? 'Anda' : m.sender?.name}
                  </span>
                  <div
                    className={`max-w-[80%] rounded-xl px-4 py-2.5 text-sm leading-relaxed ${
                      isMine
                        ? 'rounded-br-xs bg-teal-800 text-white'
                        : 'rounded-bl-xs border border-slate-200 bg-white text-slate-800'
                    }`}
                  >
                    {m.message}
                  </div>
                </div>
              )
            })
          )}
          <div ref={bottomRef} />
        </div>

        <form onSubmit={handleSend} className="flex gap-2 border-t border-slate-200 bg-white p-3.5">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Tulis pesan..."
            className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:border-teal-800 focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            disabled={sending || !text.trim()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-teal-800/80 disabled:opacity-50"
          >
            <Send className="h-3.5 w-3.5" /> Kirim
          </button>
        </form>
      </div>
    </div>
  )
}
