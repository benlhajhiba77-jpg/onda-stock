// src/store/authStore.js
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user:  null,
      token: null,
      darkMode: false,

      setAuth: (user, token) => set({ user, token }),
      logout:  ()           => set({ user: null, token: null }),
      toggleDark: ()        => set(s => ({ darkMode: !s.darkMode })),
    }),
    { name: 'onda-auth', partialize: s => ({ user: s.user, token: s.token, darkMode: s.darkMode }) }
  )
)
