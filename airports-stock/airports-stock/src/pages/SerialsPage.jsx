// src/pages/SerialsPage.jsx
import React, { useEffect, useState, useMemo } from 'react'
import toast from 'react-hot-toast'
import { serialsApi } from '../services/api.js'
import { useAuthStore } from '../store/authStore.js'
import { Badge, SearchBar, EmptyState, SkeletonRow } from '../components/ui/index.jsx'
import { SERIAL_STATUS } from '../utils/mockData.js'
import { cn } from '../utils/cn.js'

const STATUS_OPTIONS = ['Tous', 'available', 'used', 'damaged']

export default function SerialsPage() {
  const { user } = useAuthStore()
  const [serials,  setSerials]  = useState([])
  const [loading,  setLoading]  = useState(true)
  const [search,   setSearch]   = useState('')
  const [filter,   setFilter]   = useState('Tous')
  const [updating, setUpdating] = useState(null)

  useEffect(() => {
    serialsApi.getAll().then(d => { setSerials(d); setLoading(false) })
  }, [])

  const filtered = useMemo(() => serials.filter(s => {
    const ms = s.serial.toLowerCase().includes(search.toLowerCase()) || s.itemName.toLowerCase().includes(search.toLowerCase())
    const mf = filter === 'Tous' || s.status === filter
    return ms && mf
  }), [serials, search, filter])

  const handleStatusChange = async (id, newStatus) => {
    setUpdating(id)
    try {
      const updated = await serialsApi.updateStatus(id, newStatus, user?.name)
      setSerials(prev => prev.map(s => s.id === id ? updated : s))
      toast.success('Statut mis à jour')
    } catch {
      toast.error('Erreur lors de la mise à jour')
    } finally {
      setUpdating(null)
    }
  }

  const counts = useMemo(() => ({
    available: serials.filter(s => s.status === 'available').length,
    used:      serials.filter(s => s.status === 'used').length,
    damaged:   serials.filter(s => s.status === 'damaged').length,
  }), [serials])

  return (
    <div className="space-y-5">
      {/* Summary chips */}
      <div className="flex gap-3 flex-wrap">
        {Object.entries(SERIAL_STATUS).map(([key, cfg]) => (
          <div key={key} className="card px-4 py-3 flex items-center gap-3 min-w-[140px]">
            <div className={cn('w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold', cfg.color)}>
              {counts[key] ?? 0}
            </div>
            <div>
              <p className="text-xs text-slate-400">Numéros</p>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{cfg.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <SearchBar value={search} onChange={setSearch} placeholder="Rechercher par SN ou article…" />
        <div className="flex bg-slate-100 dark:bg-slate-800 rounded-xl p-1 gap-0.5">
          {STATUS_OPTIONS.map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={cn('px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                filter === s ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700')}>
              {s === 'Tous' ? 'Tous' : SERIAL_STATUS[s]?.label}
            </button>
          ))}
        </div>
        <span className="ml-auto text-xs text-slate-400">{filtered.length} numéro{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-100 dark:border-slate-700">
              <tr>
                <th className="th">Numéro de série</th>
                <th className="th">Article</th>
                <th className="th">Statut</th>
                <th className="th">Emplacement</th>
                <th className="th">Installé par</th>
                <th className="th">Date installation</th>
                <th className="th">Créé le</th>
                <th className="th text-right">Changer statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {loading ? [...Array(6)].map((_, i) => <SkeletonRow key={i} cols={8} />) :
               filtered.length === 0 ? (
                <tr><td colSpan={8}><EmptyState title="Aucun numéro de série" subtitle="Aucun résultat pour ces filtres" /></td></tr>
              ) : filtered.map(s => {
                const sc = SERIAL_STATUS[s.status]
                return (
                  <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/20 transition-colors">
                    <td className="td font-mono text-xs text-primary-700 dark:text-primary-300 font-semibold">{s.serial}</td>
                    <td className="td text-slate-700 dark:text-slate-200 max-w-[160px] truncate">{s.itemName}</td>
                    <td className="td"><Badge color={sc.color}>{sc.label}</Badge></td>
                    <td className="td font-mono text-xs text-slate-500 dark:text-slate-400">
                      <span className="bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded">{s.location}</span>
                    </td>
                    <td className="td text-slate-500 dark:text-slate-400 text-xs">{s.installedBy || '—'}</td>
                    <td className="td text-slate-400 text-xs">{s.installedOn || '—'}</td>
                    <td className="td text-slate-400 text-xs">{s.createdAt}</td>
                    <td className="td">
                      <div className="flex items-center justify-end gap-1">
                        {Object.entries(SERIAL_STATUS).filter(([k]) => k !== s.status).map(([key, cfg]) => (
                          <button key={key} onClick={() => handleStatusChange(s.id, key)}
                            disabled={updating === s.id}
                            className={cn('px-2 py-1 rounded-lg text-[10px] font-medium transition-all disabled:opacity-50', cfg.color)}>
                            {updating === s.id ? '…' : cfg.label}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
