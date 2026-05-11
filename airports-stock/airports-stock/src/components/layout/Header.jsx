// src/components/layout/Header.jsx
import React from 'react'
import { Sun, Moon, Bell } from 'lucide-react'
import { useAuthStore } from '../../store/authStore.js'
import { useLocation } from 'react-router-dom'

const PAGE_TITLES = {
  '/dashboard': { title: 'Tableau de bord', sub: 'Vue d\'ensemble du stock' },
  '/inventory':  { title: 'Gestion du Stock', sub: 'Pièces de rechange' },
  '/serials':    { title: 'Numéros de Série', sub: 'Suivi des équipements' },
  '/history':    { title: 'Historique', sub: 'Journal des opérations' },
}

export default function Header() {
  const { darkMode, toggleDark, user } = useAuthStore()
  const { pathname } = useLocation()
  const meta = PAGE_TITLES[pathname] || { title: 'ONDA Stock', sub: '' }

  return (
    <header className="h-14 bg-white dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700 flex items-center px-6 gap-4 sticky top-0 z-20">
      <div className="flex-1">
        <h1 className="text-sm font-bold text-slate-800 dark:text-white leading-none">{meta.title}</h1>
        {meta.sub && <p className="text-xs text-slate-400 mt-0.5">{meta.sub}</p>}
      </div>

      <div className="flex items-center gap-2">
        {/* Notifications */}
        <button className="relative p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
        </button>

        {/* Dark mode */}
        <button onClick={toggleDark} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors">
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* User chip */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200 dark:border-slate-700 ml-1">
          <div className="w-7 h-7 rounded-full bg-primary-600 flex items-center justify-center text-white text-xs font-bold">
            {user?.avatar}
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 leading-none">{user?.name}</p>
            <p className="text-[10px] text-slate-400 mt-0.5">{user?.role}</p>
          </div>
        </div>
      </div>
    </header>
  )
}
