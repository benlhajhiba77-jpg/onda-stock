// src/services/api.js
import axios from 'axios'
import {
  mockInventory, mockSerials, mockHistory, mockUsers,
  getStockStatus,
} from '../utils/mockData.js'

// ── Simulated async delay ─────────────────────────────────────────────────────
const delay = (ms = 400) => new Promise(r => setTimeout(r, ms))

// ── In-memory data stores (mutable) ──────────────────────────────────────────
let inventory = [...mockInventory]
let serials   = [...mockSerials]
let history   = [...mockHistory]
let _nextId   = 200

function addHistory(action, item, user, details, qty = null) {
  history = [
    { id: ++_nextId, timestamp: new Date().toISOString(), user, action, itemName: item, category: '', details, qty },
    ...history,
  ]
}

// ── AUTH ──────────────────────────────────────────────────────────────────────
export const authApi = {
  async login(email, password) {
    await delay(800)
    const user = mockUsers.find(u => u.email === email && u.password === password)
    if (!user) throw new Error('Email ou mot de passe incorrect.')
    const { password: _, ...safeUser } = user
    return { user: safeUser, token: `mock-token-${safeUser.id}-${Date.now()}` }
  },
}

// ── INVENTORY ─────────────────────────────────────────────────────────────────
export const inventoryApi = {
  async getAll() {
    await delay(500)
    return inventory.map(i => ({ ...i, status: getStockStatus(i.quantity, i.minQty) }))
  },
  async create(data, userName) {
    await delay(400)
    const item = { ...data, id: ++_nextId, lastUpdated: new Date().toISOString().split('T')[0], status: getStockStatus(data.quantity, data.minQty) }
    inventory = [item, ...inventory]
    addHistory('ADD', item.name, userName, `Ajout de ${item.quantity} ${item.unit} au stock`, item.quantity)
    return item
  },
  async update(id, data, userName) {
    await delay(400)
    inventory = inventory.map(i => i.id === id ? { ...i, ...data, lastUpdated: new Date().toISOString().split('T')[0], status: getStockStatus(data.quantity ?? i.quantity, data.minQty ?? i.minQty) } : i)
    const item = inventory.find(i => i.id === id)
    addHistory('UPDATE', item.name, userName, 'Mise à jour de l\'article')
    return item
  },
  async delete(id, userName) {
    await delay(400)
    const item = inventory.find(i => i.id === id)
    inventory = inventory.filter(i => i.id !== id)
    addHistory('DELETE', item?.name || 'Inconnu', userName, 'Article supprimé')
  },
}

// ── SERIALS ───────────────────────────────────────────────────────────────────
export const serialsApi = {
  async getAll() {
    await delay(400)
    return [...serials]
  },
  async updateStatus(id, status, userName) {
    await delay(300)
    serials = serials.map(s => s.id === id ? { ...s, status } : s)
    const s = serials.find(s => s.id === id)
    addHistory('UPDATE', s?.itemName || '', userName, `Statut SN mis à jour: ${status}`)
    return serials.find(s => s.id === id)
  },
}

// ── HISTORY ───────────────────────────────────────────────────────────────────
export const historyApi = {
  async getAll() {
    await delay(400)
    return [...history]
  },
}

// ── STATS ─────────────────────────────────────────────────────────────────────
export const statsApi = {
  async getDashboard() {
    await delay(500)
    const items  = inventory.map(i => ({ ...i, status: getStockStatus(i.quantity, i.minQty) }))
    const total       = items.length
    const lowStock    = items.filter(i => i.status === 'critical' || i.status === 'warning').length
    const outOfStock  = items.filter(i => i.status === 'out').length
    const totalValue  = items.reduce((s, i) => s + i.quantity * i.price, 0)

    const byCategory = {}
    items.forEach(i => {
      if (!byCategory[i.category]) byCategory[i.category] = { count: 0, value: 0 }
      byCategory[i.category].count++
      byCategory[i.category].value += i.quantity * i.price
    })
    const categoryChart = Object.entries(byCategory).map(([name, v]) => ({ name, ...v }))

    const stockTrend = [
      { month: 'Nov', value: 85 }, { month: 'Déc', value: 92 }, { month: 'Jan', value: 78 },
      { month: 'Fév', value: 95 }, { month: 'Mar', value: 88 }, { month: 'Avr', value: total },
    ]

    return { total, lowStock, outOfStock, totalValue, categoryChart, stockTrend, recentHistory: history.slice(0, 5) }
  },
}
