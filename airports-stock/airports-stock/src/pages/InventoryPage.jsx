// src/pages/InventoryPage.jsx
import React, { useEffect, useState, useMemo } from 'react'
import { Plus, Edit2, Trash2, ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { useInventoryStore } from '../store/inventoryStore.js'
import { useAuthStore } from '../store/authStore.js'
import { Badge, SearchBar, EmptyState, ConfirmDialog, SkeletonRow } from '../components/ui/index.jsx'
import ItemForm from '../components/ui/ItemForm.jsx'
import { STATUS_CONFIG, CATEGORIES, getStockStatus } from '../utils/mockData.js'
import { cn } from '../utils/cn.js'

const PAGE_SIZE = 8

export default function InventoryPage() {
  const { items, loading, fetch, add, update, remove } = useInventoryStore()
  const { user } = useAuthStore()

  const [search,      setSearch]      = useState('')
  const [catFilter,   setCatFilter]   = useState('Toutes')
  const [statusFilter,setStatusFilter]= useState('Tous')
  const [sortKey,     setSortKey]     = useState('name')
  const [sortDir,     setSortDir]     = useState('asc')
  const [page,        setPage]        = useState(1)
  const [formOpen,    setFormOpen]    = useState(false)
  const [editItem,    setEditItem]    = useState(null)
  const [deleteItem,  setDeleteItem]  = useState(null)

  useEffect(() => { fetch() }, [])

  const filtered = useMemo(() => {
    return items
      .filter(i => {
        const ms = i.name.toLowerCase().includes(search.toLowerCase()) || i.ref?.toLowerCase().includes(search.toLowerCase())
        const mc = catFilter === 'Toutes' || i.category === catFilter
        const mst= statusFilter === 'Tous' || getStockStatus(i.quantity, i.minQty) === statusFilter
        return ms && mc && mst
      })
      .sort((a, b) => {
        const av = a[sortKey], bv = b[sortKey]
        if (av < bv) return sortDir === 'asc' ? -1 : 1
        if (av > bv) return sortDir === 'asc' ? 1 : -1
        return 0
      })
  }, [items, search, catFilter, statusFilter, sortKey, sortDir])

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleSort = key => {
    setSortKey(key); setSortDir(d => key === sortKey ? (d === 'asc' ? 'desc' : 'asc') : 'asc')
  }

  const handleAdd = async data => {
    await add(data, user?.name)
    setFormOpen(false)
    toast.success('Article ajouté avec succès')
  }
  const handleEdit = async data => {
    await update(editItem.id, data, user?.name)
    setEditItem(null); setFormOpen(false)
    toast.success('Article mis à jour')
  }
  const handleDelete = async () => {
    await remove(deleteItem.id, user?.name)
    setDeleteItem(null)
    toast.success('Article supprimé')
  }

  const SortIcon = ({ col }) => {
    if (sortKey !== col) return <ChevronUp size={12} className="opacity-20" />
    return sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />
  }
  const Th = ({ col, children }) => (
    <th className={cn('th cursor-pointer hover:text-slate-700 dark:hover:text-slate-200 select-none')} onClick={() => handleSort(col)}>
      <span className="flex items-center gap-1">{children}<SortIcon col={col} /></span>
    </th>
  )

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <SearchBar value={search} onChange={v => { setSearch(v); setPage(1) }} placeholder="Rechercher article ou référence…" />

        {/* Category tabs */}
        <div className="flex bg-slate-100 dark:bg-slate-800 rounded-xl p-1 gap-0.5">
          {['Toutes', ...CATEGORIES].map(c => (
            <button key={c} onClick={() => { setCatFilter(c); setPage(1) }}
              className={cn('px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                catFilter === c ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              )}>{c === 'Toutes' ? 'Toutes' : c}</button>
          ))}
        </div>

        {/* Status filter */}
        <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1) }}
          className="input text-xs py-2 w-auto">
          <option value="Tous">Tous les statuts</option>
          {Object.entries(STATUS_CONFIG).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>

        <div className="ml-auto flex items-center gap-3">
          <span className="text-xs text-slate-400">{filtered.length} article{filtered.length !== 1 ? 's' : ''}</span>
          <button onClick={() => { setEditItem(null); setFormOpen(true) }} className="btn-primary">
            <Plus size={14} /> Ajouter
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-100 dark:border-slate-700">
              <tr>
                <Th col="name">Désignation</Th>
                <Th col="ref">Référence</Th>
                <Th col="category">Catégorie</Th>
                <Th col="quantity">Quantité</Th>
                <th className="th">Statut</th>
                <Th col="price">Prix (MAD)</Th>
                <Th col="location">Emplacement</Th>
                <th className="th text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {loading ? [...Array(PAGE_SIZE)].map((_, i) => <SkeletonRow key={i} cols={8} />)
              : paged.length === 0 ? (
                <tr><td colSpan={8}><EmptyState title="Aucun article trouvé" subtitle="Modifiez vos filtres ou ajoutez un article" /></td></tr>
              ) : paged.map(item => {
                const status = getStockStatus(item.quantity, item.minQty)
                const sc = STATUS_CONFIG[status]
                return (
                  <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/20 transition-colors group">
                    <td className="td font-medium text-slate-800 dark:text-slate-100 max-w-[180px] truncate">{item.name}</td>
                    <td className="td font-mono text-xs text-slate-500 dark:text-slate-400">{item.ref}</td>
                    <td className="td">
                      <span className="inline-flex px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">{item.category}</span>
                    </td>
                    <td className="td">
                      <div>
                        <span className={cn('font-semibold font-mono', status === 'out' ? 'text-slate-400' : status === 'critical' ? 'text-red-600 dark:text-red-400' : status === 'warning' ? 'text-amber-600 dark:text-amber-400' : 'text-slate-700 dark:text-slate-200')}>
                          {item.quantity}
                        </span>
                        <span className="text-xs text-slate-400 ml-1">{item.unit}</span>
                        <div className="h-1 w-16 bg-slate-100 dark:bg-slate-700 rounded-full mt-1 overflow-hidden">
                          <div className={cn('h-full rounded-full', status === 'out' ? 'bg-slate-300' : status === 'critical' ? 'bg-red-500' : status === 'warning' ? 'bg-amber-400' : 'bg-emerald-500')}
                            style={{ width: `${Math.min(100, (item.quantity / (item.minQty * 2)) * 100)}%` }} />
                        </div>
                      </div>
                    </td>
                    <td className="td"><Badge color={sc.color}>{sc.label}</Badge></td>
                    <td className="td font-mono">{item.price.toLocaleString()}</td>
                    <td className="td">
                      <span className="font-mono text-xs bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded">{item.location}</span>
                    </td>
                    <td className="td">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => { setEditItem(item); setFormOpen(true) }}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors">
                          <Edit2 size={13} />
                        </button>
                        <button onClick={() => setDeleteItem(item)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 dark:border-slate-700">
            <span className="text-xs text-slate-400">Page {page} sur {totalPages}</span>
            <div className="flex gap-1">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 transition-colors">
                <ChevronLeft size={14} className="text-slate-600 dark:text-slate-300" />
              </button>
              {[...Array(totalPages)].map((_, i) => (
                <button key={i} onClick={() => setPage(i + 1)}
                  className={cn('w-7 h-7 rounded-lg text-xs font-medium transition-all', page === i + 1 ? 'bg-primary-600 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300')}>
                  {i + 1}
                </button>
              ))}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 transition-colors">
                <ChevronRight size={14} className="text-slate-600 dark:text-slate-300" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      <ItemForm open={formOpen} onClose={() => { setFormOpen(false); setEditItem(null) }}
        onSubmit={editItem ? handleEdit : handleAdd} initialData={editItem} />
      <ConfirmDialog open={!!deleteItem}
        title="Supprimer l'article ?"
        message={`"${deleteItem?.name}" sera définitivement supprimé du stock.`}
        onConfirm={handleDelete} onCancel={() => setDeleteItem(null)} />
    </div>
  )
}
