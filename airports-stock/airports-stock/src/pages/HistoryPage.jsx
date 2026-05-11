// src/pages/HistoryPage.jsx
import React, { useEffect, useState, useMemo } from 'react'
import { historyApi } from '../services/api.js'
import { SearchBar, EmptyState, Badge } from '../components/ui/index.jsx'
import { cn } from '../utils/cn.js'

const ACTION_CONFIG = {
  ADD:    { label: 'Ajout',     icon: '+', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400', dot: 'bg-emerald-500', iconBg: 'bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400' },
  UPDATE: { label: 'Modif.',    icon: '✎', color: 'bg-blue-100    text-blue-700    dark:bg-blue-900/30    dark:text-blue-400',    dot: 'bg-blue-500',    iconBg: 'bg-blue-100    dark:bg-blue-900/20    text-blue-600    dark:text-blue-400'    },
  DELETE: { label: 'Suppr.',    icon: '×', color: 'bg-red-100     text-red-700     dark:bg-red-900/30     dark:text-red-400',     dot: 'bg-red-500',     iconBg: 'bg-red-100     dark:bg-red-900/20     text-red-600     dark:text-red-400'     },
  MOVE:   { label: 'Transfert', icon: '→', color: 'bg-amber-100   text-amber-700   dark:bg-amber-900/30   dark:text-amber-400',   dot: 'bg-amber-400',   iconBg: 'bg-amber-100   dark:bg-amber-900/20   text-amber-600   dark:text-amber-400'   },
}
const AVATAR_COLOR = { A: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300', S: 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300', K: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300' }

function groupByDay(logs) {
  const groups = {}
  logs.forEach(l => {
    const d   = new Date(l.timestamp)
    const key = d.toDateString()
    const today     = new Date().toDateString()
    const yesterday = new Date(Date.now() - 86400000).toDateString()
    const label = key === today ? 'Aujourd\'hui' : key === yesterday ? 'Hier'
      : d.toLocaleDateString('fr-MA', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
    if (!groups[key]) groups[key] = { label, items: [] }
    groups[key].items.push(l)
  })
  return Object.values(groups)
}

export default function HistoryPage() {
  const [logs,    setLogs]    = useState([])
  const [loading, setLoading] = useState(true)
  const [search,  setSearch]  = useState('')
  const [action,  setAction]  = useState('Tous')

  useEffect(() => {
    historyApi.getAll().then(d => { setLogs(d); setLoading(false) })
  }, [])

  const filtered = useMemo(() => logs.filter(l => {
    const ms = l.itemName.toLowerCase().includes(search.toLowerCase()) || l.user.toLowerCase().includes(search.toLowerCase()) || l.details.toLowerCase().includes(search.toLowerCase())
    const ma = action === 'Tous' || l.action === action
    return ms && ma
  }), [logs, search, action])

  const groups = useMemo(() => groupByDay(filtered), [filtered])

  const fmtTime = iso => new Date(iso).toLocaleTimeString('fr-MA', { hour: '2-digit', minute: '2-digit' })
  const fmtDate = iso => new Date(iso).toLocaleDateString('fr-MA', { day: '2-digit', month: 'short', year: 'numeric' })

  const stats = useMemo(() => ({
    add:    filtered.filter(l => l.action === 'ADD').length,
    update: filtered.filter(l => l.action === 'UPDATE').length,
    delete: filtered.filter(l => l.action === 'DELETE').length,
    move:   filtered.filter(l => l.action === 'MOVE').length,
  }), [filtered])

  return (
    <div className="space-y-5">
      {/* Stats chips */}
      <div className="flex gap-3 flex-wrap">
        {Object.entries(ACTION_CONFIG).map(([key, cfg]) => (
          <div key={key} className="flex items-center gap-2 card px-4 py-2.5">
            <span className={cn('w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold', cfg.iconBg)}>{cfg.icon}</span>
            <div>
              <p className="text-xs text-slate-400">{cfg.label}</p>
              <p className="text-base font-bold text-slate-700 dark:text-slate-200">{stats[key.toLowerCase()] ?? 0}</p>
            </div>
          </div>
        ))}
        <div className="ml-auto flex items-center card px-4 py-2.5">
          <div>
            <p className="text-xs text-slate-400">Total</p>
            <p className="text-base font-bold text-slate-700 dark:text-slate-200">{filtered.length}</p>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <SearchBar value={search} onChange={setSearch} placeholder="Rechercher opération, article, utilisateur…" />
        <div className="flex bg-slate-100 dark:bg-slate-800 rounded-xl p-1 gap-0.5">
          {['Tous', 'ADD', 'UPDATE', 'DELETE', 'MOVE'].map(a => (
            <button key={a} onClick={() => setAction(a)}
              className={cn('px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                action === a ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-200')}>
              {a === 'Tous' ? 'Tous' : ACTION_CONFIG[a]?.label}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline */}
      {loading ? (
        <div className="card p-5 space-y-4">
          {[...Array(5)].map((_, i) => <div key={i} className="skeleton h-16 rounded-xl" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="card"><EmptyState title="Aucune opération trouvée" subtitle="Modifiez vos filtres de recherche" /></div>
      ) : (
        <div className="card overflow-hidden">
          {groups.map((group, gi) => (
            <div key={gi}>
              {/* Day header */}
              <div className="flex items-center gap-3 px-5 py-2.5 bg-slate-50 dark:bg-slate-800/60 border-y border-slate-100 dark:border-slate-700 first:border-t-0">
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest capitalize">{group.label}</span>
                <span className="bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-500 text-[10px] font-medium px-2 py-0.5 rounded-full">{group.items.length}</span>
              </div>

              {/* Entries */}
              <div className="divide-y divide-slate-50 dark:divide-slate-700/40">
                {group.items.map((log, idx) => {
                  const ac  = ACTION_CONFIG[log.action] || ACTION_CONFIG.UPDATE
                  const avK = log.user?.charAt(0)
                  const avC = AVATAR_COLOR[avK] || 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                  return (
                    <div key={log.id} className="flex items-start gap-4 px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-700/20 transition-colors">
                      {/* Icon + connector */}
                      <div className="flex flex-col items-center gap-1 flex-shrink-0 mt-0.5">
                        <div className={cn('w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold', ac.iconBg)}>{ac.icon}</div>
                        {idx < group.items.length - 1 && <div className="w-px h-4 bg-slate-100 dark:bg-slate-700" />}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3 mb-1">
                          <div className="flex items-center gap-2 flex-wrap min-w-0">
                            <Badge color={ac.color}>{ac.label}</Badge>
                            <span className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">{log.itemName}</span>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="text-xs font-mono font-medium text-slate-600 dark:text-slate-300">{fmtTime(log.timestamp)}</p>
                            <p className="text-[10px] text-slate-400">{fmtDate(log.timestamp)}</p>
                          </div>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">{log.details}</p>
                        <div className="flex items-center gap-1.5">
                          <span className={cn('w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold flex-shrink-0', avC)}>{avK}</span>
                          <span className="text-[11px] text-slate-400">{log.user}</span>
                          {log.qty != null && (
                            <span className={cn('ml-1 text-[10px] font-semibold font-mono px-1.5 py-0.5 rounded-full', log.qty > 0 ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' : 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400')}>
                              {log.qty > 0 ? '+' : ''}{log.qty}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
