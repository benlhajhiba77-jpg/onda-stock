// src/store/inventoryStore.js
import { create } from 'zustand'
import { inventoryApi } from '../services/api.js'

export const useInventoryStore = create((set, get) => ({
  items:   [],
  loading: false,
  error:   null,

  fetch: async () => {
    set({ loading: true, error: null })
    try {
      const items = await inventoryApi.getAll()
      set({ items, loading: false })
    } catch (e) {
      set({ error: e.message, loading: false })
    }
  },

  add: async (data, userName) => {
    const item = await inventoryApi.create(data, userName)
    set(s => ({ items: [item, ...s.items] }))
    return item
  },

  update: async (id, data, userName) => {
    const item = await inventoryApi.update(id, data, userName)
    set(s => ({ items: s.items.map(i => i.id === id ? item : i) }))
    return item
  },

  remove: async (id, userName) => {
    await inventoryApi.delete(id, userName)
    set(s => ({ items: s.items.filter(i => i.id !== id) }))
  },
}))
