'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Shield, Mail, MessageCircle, Phone, Search, Filter, LogOut, RefreshCw,
  CheckCircle2, Clock, XCircle, AlertCircle, User, FileText, Send, Trash2,
  TrendingUp, ChevronDown, Copy, ExternalLink, Eye, X, Bell, Lock
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'

const STATUSES = [
  { value: 'new', label: 'New', icon: AlertCircle, color: 'amber' },
  { value: 'contacted', label: 'Contacted', icon: Clock, color: 'blue' },
  { value: 'in-progress', label: 'In Progress', icon: TrendingUp, color: 'violet' },
  { value: 'closed', label: 'Closed', icon: CheckCircle2, color: 'emerald' },
]

const STATUS_COLORS = {
  new: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
  contacted: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
  'in-progress': 'bg-violet-500/20 text-violet-300 border-violet-500/40',
  closed: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
}

function LoginScreen({ onLogin }) {
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const r = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      const data = await r.json()
      if (r.ok && data.token) {
        localStorage.setItem('shukla_admin_token', data.token)
        toast.success('Welcome, Admin!')
        onLogin(data.token)
      } else {
        toast.error(data.error || 'Invalid password')
      }
    } catch {
      toast.error('Login failed. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[140px]" />
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        <div className="gradient-border rounded-3xl glass-strong p-8">
          <div className="flex items-center gap-3 mb-7">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1a1a1a] to-black border border-amber-400/40 flex items-center justify-center">
              <Shield className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600 bg-clip-text text-transparent">Admin Panel</h1>
              <p className="text-xs text-white/60">Shukla Enterprises</p>
            </div>
          </div>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="text-xs text-white/60 mb-1.5 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <Input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="bg-white/5 border-white/10 text-white pl-10 h-12 rounded-xl"
                  autoFocus
                />
              </div>
            </div>
            <Button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-black font-semibold h-12 rounded-xl">
              {loading ? 'Signing in…' : 'Sign In'}
            </Button>
          </form>
          <p className="text-[11px] text-white/40 mt-6 text-center">Authorized personnel only. All access is logged.</p>
        </div>
      </motion.div>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="gradient-border rounded-2xl glass p-5">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs text-white/50">{label}</div>
          <div className="text-3xl font-bold mt-1">{value}</div>
        </div>
        <div className={`w-10 h-10 rounded-xl bg-${color}-500/15 border border-${color}-400/30 flex items-center justify-center`}>
          <Icon className={`w-5 h-5 text-${color}-300`} />
        </div>
      </div>
    </div>
  )
}

function InquiryDrawer({ inquiry, token, onClose, onUpdate }) {
  const [notes, setNotes] = useState(inquiry?.notes || '')
  const [saving, setSaving] = useState(false)

  if (!inquiry) return null

  const updateStatus = async (status) => {
    setSaving(true)
    try {
      const r = await fetch(`/api/admin/inquiries/${inquiry.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'X-Admin-Token': token },
        body: JSON.stringify({ status, notes }),
      })
      if (r.ok) {
        toast.success('Updated')
        onUpdate()
      } else toast.error('Update failed')
    } finally { setSaving(false) }
  }

  const saveNotes = async () => {
    setSaving(true)
    try {
      const r = await fetch(`/api/admin/inquiries/${inquiry.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'X-Admin-Token': token },
        body: JSON.stringify({ notes }),
      })
      if (r.ok) { toast.success('Notes saved'); onUpdate() }
      else toast.error('Save failed')
    } finally { setSaving(false) }
  }

  const remove = async () => {
    if (!confirm('Delete this inquiry permanently?')) return
    const r = await fetch(`/api/admin/inquiries/${inquiry.id}`, {
      method: 'DELETE',
      headers: { 'X-Admin-Token': token },
    })
    if (r.ok) { toast.success('Deleted'); onUpdate(); onClose() }
    else toast.error('Delete failed')
  }

  const copy = (text) => {
    navigator.clipboard.writeText(text)
    toast.success('Copied to clipboard')
  }

  const cleanPhone = inquiry.phone.replace(/[^\d]/g, '')

  return (
    <motion.div
      initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
      transition={{ type: 'tween', duration: 0.3 }}
      className="fixed top-0 right-0 bottom-0 w-full sm:max-w-xl z-50 glass-strong border-l border-white/10 overflow-y-auto"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between p-5 border-b border-white/10 glass-strong">
        <div>
          <div className="text-xs text-white/50">Inquiry Detail</div>
          <h2 className="font-display text-xl font-bold">{inquiry.name}</h2>
        </div>
        <button onClick={onClose} className="w-9 h-9 rounded-lg hover:bg-white/10 flex items-center justify-center"><X className="w-5 h-5" /></button>
      </div>

      <div className="p-5 space-y-5">
        {/* Status */}
        <div>
          <div className="text-xs text-white/50 mb-2">Status</div>
          <div className="flex flex-wrap gap-2">
            {STATUSES.map(s => (
              <button key={s.value} onClick={() => updateStatus(s.value)} disabled={saving}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${inquiry.status === s.value ? STATUS_COLORS[s.value] : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'}`}>
                <s.icon className="w-3 h-3 inline mr-1.5" /> {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Contact actions */}
        <div className="grid grid-cols-2 gap-2">
          <a href={`tel:${inquiry.phone}`} className="gradient-border rounded-xl glass p-4 hover:bg-white/5 transition">
            <Phone className="w-4 h-4 text-emerald-300 mb-2" />
            <div className="text-[10px] text-white/50">Call</div>
            <div className="text-sm font-semibold">{inquiry.phone}</div>
          </a>
          <a href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(`Hi ${inquiry.name}, this is Shukla Enterprises regarding your inquiry about ${inquiry.service}.`)}`} target="_blank" rel="noopener noreferrer" className="gradient-border rounded-xl glass p-4 hover:bg-white/5 transition">
            <MessageCircle className="w-4 h-4 text-emerald-300 mb-2" />
            <div className="text-[10px] text-white/50">WhatsApp</div>
            <div className="text-sm font-semibold">Open chat</div>
          </a>
        </div>

        {/* Customer */}
        <div className="gradient-border rounded-xl glass p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-xs text-white/50">Email</div>
            {inquiry.email && <button onClick={() => copy(inquiry.email)}><Copy className="w-3.5 h-3.5 text-white/40 hover:text-white" /></button>}
          </div>
          <div className="text-sm break-all">{inquiry.email || '—'}</div>
        </div>

        <div className="gradient-border rounded-xl glass p-4">
          <div className="text-xs text-white/50 mb-2">Service Requested</div>
          <Badge className="bg-amber-500/15 text-amber-200 border border-amber-500/40">{inquiry.service}</Badge>
        </div>

        <div className="gradient-border rounded-xl glass p-4">
          <div className="text-xs text-white/50 mb-2">Message</div>
          <p className="text-sm text-white/85 whitespace-pre-wrap leading-relaxed">{inquiry.message || '— No message —'}</p>
        </div>

        {/* Notes */}
        <div>
          <div className="text-xs text-white/50 mb-2">Internal Notes</div>
          <Textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Add internal notes about this customer…" rows={4} className="bg-white/5 border-white/10 text-white rounded-xl resize-none" />
          <Button onClick={saveNotes} disabled={saving} size="sm" className="mt-2 bg-white/10 hover:bg-white/15 text-white rounded-lg">Save Notes</Button>
        </div>

        {/* Delivery status */}
        <div className="grid grid-cols-2 gap-2">
          <div className={`gradient-border rounded-xl glass p-3 flex items-center gap-2 ${inquiry.emailSent ? '' : 'opacity-60'}`}>
            <Mail className={`w-4 h-4 ${inquiry.emailSent ? 'text-emerald-300' : 'text-white/40'}`} />
            <div>
              <div className="text-[10px] text-white/50">Email Notification</div>
              <div className="text-xs font-semibold">{inquiry.emailSent ? 'Sent' : 'Not sent'}</div>
            </div>
          </div>
          <div className={`gradient-border rounded-xl glass p-3 flex items-center gap-2 ${inquiry.whatsappSent ? '' : 'opacity-60'}`}>
            <MessageCircle className={`w-4 h-4 ${inquiry.whatsappSent ? 'text-emerald-300' : 'text-white/40'}`} />
            <div>
              <div className="text-[10px] text-white/50">WhatsApp Notification</div>
              <div className="text-xs font-semibold">{inquiry.whatsappSent ? 'Sent' : 'Not sent'}</div>
            </div>
          </div>
        </div>

        <div className="text-[11px] text-white/40 pt-2">
          Received: {new Date(inquiry.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
          <div>ID: {inquiry.id}</div>
        </div>

        <Button onClick={remove} variant="outline" className="w-full border-red-500/30 text-red-300 hover:bg-red-500/10 hover:text-red-200 rounded-xl">
          <Trash2 className="w-4 h-4 mr-2" /> Delete inquiry
        </Button>
      </div>
    </motion.div>
  )
}

export default function AdminPage() {
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState({ inquiries: [], stats: { total: 0, new: 0, contacted: 0, inProgress: 0, closed: 0 } })
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    const t = typeof window !== 'undefined' ? localStorage.getItem('shukla_admin_token') : null
    if (t) setToken(t)
  }, [])

  const load = async () => {
    if (!token) return
    setLoading(true)
    try {
      const r = await fetch('/api/admin/inquiries', { headers: { 'X-Admin-Token': token } })
      if (r.status === 401) {
        localStorage.removeItem('shukla_admin_token'); setToken(null); return
      }
      const d = await r.json()
      setData(d)
    } catch { toast.error('Failed to load') } finally { setLoading(false) }
  }

  useEffect(() => { if (token) load() }, [token])
  // auto-refresh every 30s
  useEffect(() => {
    if (!token) return
    const i = setInterval(load, 30000)
    return () => clearInterval(i)
  }, [token])

  const testNotify = async () => {
    toast.loading('Sending test notifications…', { id: 'test' })
    try {
      const r = await fetch('/api/admin/test-notify', { method: 'POST', headers: { 'X-Admin-Token': token } })
      const d = await r.json()
      const msgs = []
      if (d.email?.ok) msgs.push('✅ Email sent')
      else if (d.email?.skipped) msgs.push('⏭️ Email skipped — Resend not configured')
      else msgs.push(`❌ Email: ${d.email?.error || 'failed'}`)
      if (d.whatsapp?.ok) msgs.push('✅ WhatsApp sent')
      else if (d.whatsapp?.skipped) msgs.push('⏭️ WhatsApp skipped — WaSender not configured')
      else msgs.push(`❌ WhatsApp: ${d.whatsapp?.error || 'failed'}`)
      toast.success(msgs.join('\n'), { id: 'test', duration: 6000 })
    } catch { toast.error('Test failed', { id: 'test' }) }
  }

  const logout = () => {
    localStorage.removeItem('shukla_admin_token')
    setToken(null); setData({ inquiries: [], stats: { total: 0, new: 0, contacted: 0, inProgress: 0, closed: 0 } })
  }

  const filtered = useMemo(() => {
    let list = data.inquiries
    if (filter !== 'all') list = list.filter(i => i.status === filter)
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(i => (i.name + i.phone + (i.email || '') + i.service + (i.message || '')).toLowerCase().includes(q))
    }
    return list
  }, [data.inquiries, filter, search])

  if (!token) return <LoginScreen onLogin={setToken} />

  return (
    <div className="min-h-screen pb-20">
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-amber-500/8 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Header */}
      <header className="sticky top-0 z-30 glass-strong border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1a1a1a] to-black border border-amber-400/40 flex items-center justify-center font-display text-lg font-bold">
              <span className="bg-gradient-to-br from-amber-200 via-yellow-400 to-amber-600 bg-clip-text text-transparent">S</span>
            </div>
            <div>
              <div className="font-display text-base font-bold bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600 bg-clip-text text-transparent">Admin · Shukla Enterprises</div>
              <div className="text-[10px] text-white/50">Inquiry Management Dashboard</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={testNotify} size="sm" variant="outline" className="glass border-amber-400/30 text-amber-200 hover:bg-amber-500/10 rounded-lg hidden sm:inline-flex">
              <Bell className="w-3.5 h-3.5 mr-1.5" /> Test Notify
            </Button>
            <Button onClick={load} disabled={loading} size="sm" variant="outline" className="glass border-white/10 hover:bg-white/5 text-white rounded-lg">
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span className="ml-1.5 hidden sm:inline">Refresh</span>
            </Button>
            <Button onClick={logout} size="sm" variant="outline" className="glass border-white/10 hover:bg-red-500/10 hover:text-red-300 text-white rounded-lg">
              <LogOut className="w-3.5 h-3.5" /><span className="ml-1.5 hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="relative mx-auto max-w-7xl px-4 pt-6">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
          <StatCard icon={FileText} label="Total" value={data.stats.total} color="amber" />
          <StatCard icon={AlertCircle} label="New" value={data.stats.new} color="amber" />
          <StatCard icon={Clock} label="Contacted" value={data.stats.contacted} color="blue" />
          <StatCard icon={TrendingUp} label="In Progress" value={data.stats.inProgress} color="violet" />
          <StatCard icon={CheckCircle2} label="Closed" value={data.stats.closed} color="emerald" />
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, phone, email, service…" className="bg-white/5 border-white/10 text-white pl-10 h-11 rounded-xl" />
          </div>
          <div className="flex gap-2 overflow-x-auto">
            <button onClick={() => setFilter('all')} className={`px-4 py-2 rounded-xl text-sm whitespace-nowrap transition ${filter === 'all' ? 'bg-white/15 text-white border border-white/20' : 'glass border border-white/10 text-white/60 hover:text-white'}`}>All</button>
            {STATUSES.map(s => (
              <button key={s.value} onClick={() => setFilter(s.value)} className={`px-4 py-2 rounded-xl text-sm whitespace-nowrap transition ${filter === s.value ? STATUS_COLORS[s.value] : 'glass border border-white/10 text-white/60 hover:text-white'}`}>
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Inquiry list */}
        {filtered.length === 0 ? (
          <div className="gradient-border rounded-2xl glass p-16 text-center">
            <FileText className="w-12 h-12 text-white/20 mx-auto mb-3" />
            <p className="text-white/60">{data.stats.total === 0 ? 'No inquiries yet. They\'ll appear here as customers submit the form.' : 'No matches for current filter / search.'}</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map((it, i) => (
              <motion.div
                key={it.id}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.02, 0.3) }}
                onClick={() => setSelected(it)}
                className="gradient-border rounded-2xl glass p-4 sm:p-5 cursor-pointer hover:bg-white/5 transition group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-300/20 to-yellow-700/20 border border-amber-400/30 flex items-center justify-center font-bold text-amber-200 shrink-0">
                    {it.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-semibold truncate">{it.name}</span>
                      <Badge className={`text-[10px] ${STATUS_COLORS[it.status] || ''}`}>{it.status}</Badge>
                      {it.emailSent && <Mail className="w-3 h-3 text-emerald-400" title="Email sent" />}
                      {it.whatsappSent && <MessageCircle className="w-3 h-3 text-emerald-400" title="WhatsApp sent" />}
                    </div>
                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-white/60">
                      <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {it.phone}</span>
                      {it.email && <span className="flex items-center gap-1 truncate"><Mail className="w-3 h-3" /> {it.email}</span>}
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      <Badge className="bg-amber-500/10 text-amber-200 border border-amber-500/30 text-[10px]">{it.service}</Badge>
                      <span className="text-[11px] text-white/40">{new Date(it.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })}</span>
                    </div>
                    {it.message && <p className="mt-2 text-xs text-white/60 line-clamp-2">{it.message}</p>}
                  </div>
                  <Eye className="w-4 h-4 text-white/30 group-hover:text-white shrink-0 mt-1" />
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>

      <AnimatePresence>
        {selected && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" />
            <InquiryDrawer
              inquiry={selected}
              token={token}
              onClose={() => setSelected(null)}
              onUpdate={() => { load(); /* keep drawer open with refreshed data after */ }}
            />
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
