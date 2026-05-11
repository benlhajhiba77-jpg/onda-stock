// src/components/ui/index.jsx
import React from 'react'
import { AlertTriangle, Inbox } from 'lucide-react'
import { cn } from '../../utils/cn.js'

/* ── Badge ──────────────────────────────────────────────────── */
export function Badge({ color, children, dot = true }) {
  return (
    <span className={cn('badge', color)}>
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />}
      {children}
    </span>
  )
}

/* ── Skeleton ───────────────────────────────────────────────── */
export function Skeleton({ className }) {
  return <div className={cn('skeleton', className)} />
}

export function SkeletonRow({ cols = 6 }) {
  return (
    <tr>
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="px-4 py-3.5">
          <Skeleton className={`h-4 ${i === 0 ? 'w-40' : i === cols - 1 ? 'w-16' : 'w-24'}`} />
        </td>
      ))}
    </tr>
  )
}

/* ── EmptyState ─────────────────────────────────────────────── */
export function EmptyState({ title = 'Aucune donnée', subtitle, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center mb-4">
        <Inbox className="w-7 h-7 text-slate-400" />
      </div>
      <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">{title}</p>
      {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

/* ── Confirm dialog ─────────────────────────────────────────── */
export function ConfirmDialog({ open, title, message, onConfirm, onCancel, danger = true }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in" onClick={onCancel} />
      <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-modal border border-slate-200 dark:border-slate-700 w-full max-w-sm p-6 animate-slide-up">
        <div className={cn(
          'w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4',
          danger ? 'bg-red-100 dark:bg-red-900/20' : 'bg-amber-100 dark:bg-amber-900/20'
        )}>
          <AlertTriangle className={cn('w-6 h-6', danger ? 'text-red-600' : 'text-amber-600')} />
        </div>
        <h3 className="text-base font-semibold text-center text-slate-800 dark:text-white mb-2">{title}</h3>
        <p className="text-sm text-center text-slate-500 dark:text-slate-400 mb-6">{message}</p>
        <div className="flex gap-3">
          <button onClick={onCancel} className="btn-secondary flex-1 justify-center">Annuler</button>
          <button onClick={onConfirm} className={cn('flex-1 justify-center', danger ? 'btn-danger' : 'btn-primary')}>
            Confirmer
          </button>
        </div>
      </div>
    </div>
  )
}

/* ── Modal shell ────────────────────────────────────────────── */
export function Modal({ open, onClose, title, subtitle, children, size = 'md' }) {
  if (!open) return null
  const maxW = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl' }[size]
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className={cn('relative bg-white dark:bg-slate-800 rounded-2xl shadow-modal border border-slate-200 dark:border-slate-700 w-full animate-slide-up', maxW)}>
        <div className="flex items-start justify-between p-5 border-b border-slate-100 dark:border-slate-700">
          <div>
            <h2 className="text-base font-semibold text-slate-800 dark:text-white">{title}</h2>
            {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  )
}

/* ── StatCard ───────────────────────────────────────────────── */
export function StatCard({ title, value, subtitle, icon: Icon, iconClass, trend, loading }) {
  if (loading) return (
    <div className="card p-5">
      <Skeleton className="h-10 w-10 rounded-xl mb-4" />
      <Skeleton className="h-7 w-20 mb-1" />
      <Skeleton className="h-3.5 w-32" />
    </div>
  )
  return (
    <div className="card p-5 hover:shadow-soft transition-shadow duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center', iconClass)}>
          <Icon className="w-5 h-5" />
        </div>
        {trend != null && (
          <span className={cn('text-xs font-medium px-2 py-1 rounded-full', trend >= 0 ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-red-100 text-red-700')}>
            {trend >= 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-slate-800 dark:text-white">{value}</p>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{title}</p>
      {subtitle && <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{subtitle}</p>}
    </div>
  )
}

/* ── Search + Filter bar ─────────────────────────────────────── */
export function SearchBar({ value, onChange, placeholder = 'Rechercher…' }) {
  return (
    <div className="relative">
      <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
      </svg>
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="input pl-9 w-64"
      />
    </div>
  )
}
