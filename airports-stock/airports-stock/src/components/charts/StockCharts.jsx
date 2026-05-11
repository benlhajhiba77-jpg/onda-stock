// src/components/charts/StockCharts.jsx
import React from 'react'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'

const COLORS = ['#1d4ed8', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 shadow-soft text-xs">
      {label && <p className="font-semibold text-slate-700 dark:text-slate-200 mb-1">{label}</p>}
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }} className="font-medium">{p.name}: {typeof p.value === 'number' && p.name?.includes('Valeur') ? `${p.value.toLocaleString()} MAD` : p.value}</p>
      ))}
    </div>
  )
}

export function StockTrendChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="stockGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#1d4ed8" stopOpacity={0.15} />
            <stop offset="95%" stopColor="#1d4ed8" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-slate-100 dark:text-slate-700" />
        <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'currentColor' }} className="text-slate-400" />
        <YAxis tick={{ fontSize: 11, fill: 'currentColor' }} className="text-slate-400" />
        <Tooltip content={<CustomTooltip />} />
        <Area type="monotone" dataKey="value" name="Articles" stroke="#1d4ed8" strokeWidth={2} fill="url(#stockGrad)" />
      </AreaChart>
    </ResponsiveContainer>
  )
}

export function CategoryBarChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-slate-100 dark:text-slate-700" />
        <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'currentColor' }} className="text-slate-400" />
        <YAxis tick={{ fontSize: 11, fill: 'currentColor' }} className="text-slate-400" />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="count" name="Articles" radius={[6, 6, 0, 0]}>
          {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

export function StatusPieChart({ data }) {
  const PIE_COLORS = { healthy: '#10b981', warning: '#f59e0b', critical: '#ef4444', out: '#94a3b8' }
  const labels = { healthy: 'En stock', warning: 'Faible', critical: 'Critique', out: 'Épuisé' }
  return (
    <ResponsiveContainer width="100%" height={180}>
      <PieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
          {data.map((entry, i) => (
            <Cell key={i} fill={PIE_COLORS[entry.name] || COLORS[i]} strokeWidth={0} />
          ))}
        </Pie>
        <Tooltip formatter={(v, n) => [v, labels[n] || n]} />
        <Legend formatter={n => labels[n] || n} iconType="circle" iconSize={8}
          wrapperStyle={{ fontSize: 11 }} />
      </PieChart>
    </ResponsiveContainer>
  )
}
