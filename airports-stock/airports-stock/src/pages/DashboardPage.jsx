// src/pages/DashboardPage.jsx
import React, { useEffect, useState } from 'react'
import { Package, AlertTriangle, TrendingDown, DollarSign, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { statsApi } from '../services/api.js'
import { StatCard, Badge } from '../components/ui/index.jsx'
import { StockTrendChart, CategoryBarChart, StatusPieChart } from '../components/charts/StockCharts.jsx'
import { STATUS_CONFIG, getStockStatus } from '../utils/mockData.js'

const ACTION_LABEL = { ADD: { label: 'Ajout', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' }, UPDATE: { label: 'Modif.', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' }, DELETE: { label: 'Suppr.', color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' }, MOVE: { label: 'Transfert', color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' } }

export default function DashboardPage() {
  const navigate = useNavigate()
  const [data,    setData]    = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    statsApi.getDashboard().then(d => { setData(d); setLoading(false) })
  }, [])

  const pieData = data ? [
    { name: 'healthy',  value: data.total - data.lowStock - data.outOfStock },
    { name: 'warning',  value: Math.floor(data.lowStock / 2) },
    { name: 'critical', value: Math.ceil(data.lowStock / 2) },
    { name: 'out',      value: data.outOfStock },
  ].filter(d => d.value > 0) : []

  const today = new Date().toLocaleDateString('fr-MA', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">Tableau de bord</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5 capitalize">{today}</p>
        </div>
        <button onClick={() => navigate('/inventory')} className="btn-primary">
          <Package size={14} /> Gérer le stock
        </button>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard loading={loading} title="Total articles" value={data?.total ?? '—'}
          subtitle="Toutes catégories" icon={Package} trend={3.2}
          iconClass="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400" />
        <StatCard loading={loading} title="Stock faible" value={data?.lowStock ?? '—'}
          subtitle="Sous le seuil minimum" icon={AlertTriangle}
          iconClass="bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400" />
        <StatCard loading={loading} title="Articles épuisés" value={data?.outOfStock ?? '—'}
          subtitle="Rupture de stock" icon={TrendingDown}
          iconClass="bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400" />
        <StatCard loading={loading} title="Valeur totale" value={data ? `${(data.totalValue / 1000).toFixed(0)}K MAD` : '—'}
          subtitle="Valeur du stock" icon={DollarSign} trend={1.8}
          iconClass="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Trend */}
        <div className="lg:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Évolution du stock</p>
              <p className="text-xs text-slate-400 mt-0.5">6 derniers mois</p>
            </div>
          </div>
          {loading ? <div className="h-48 skeleton rounded-xl" /> : <StockTrendChart data={data?.stockTrend ?? []} />}
        </div>

        {/* Pie */}
        <div className="card p-5">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">État du stock</p>
          <p className="text-xs text-slate-400 mb-3">Répartition par statut</p>
          {loading ? <div className="h-44 skeleton rounded-xl" /> : <StatusPieChart data={pieData} />}
        </div>
      </div>

      {/* Category bar + recent activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Category bar */}
        <div className="card p-5">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4">Stock par catégorie</p>
          {loading ? <div className="h-48 skeleton rounded-xl" /> : <CategoryBarChart data={data?.categoryChart ?? []} />}
        </div>

        {/* Recent history */}
        <div className="card p-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Activité récente</p>
            <button onClick={() => navigate('/history')} className="flex items-center gap-1 text-xs text-primary-600 hover:text-primary-700 dark:text-primary-400">
              Tout voir <ArrowRight size={12} />
            </button>
          </div>
          {loading ? (
            <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="skeleton h-10 rounded-lg" />)}</div>
          ) : (
            <div className="space-y-2 flex-1">
              {(data?.recentHistory ?? []).map(log => {
                const ac = ACTION_LABEL[log.action] || { label: log.action, color: 'bg-slate-100 text-slate-600' }
                return (
                  <div key={log.id} className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                    <span className={`badge text-[10px] mt-0.5 flex-shrink-0 ${ac.color}`}>{ac.label}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-slate-700 dark:text-slate-200 truncate">{log.itemName}</p>
                      <p className="text-[10px] text-slate-400">{log.user} · {new Date(log.timestamp).toLocaleString('fr-MA', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
