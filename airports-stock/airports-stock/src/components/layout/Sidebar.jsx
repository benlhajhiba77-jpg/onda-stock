// src/components/layout/Sidebar.jsx
import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Package, Hash, History, LogOut, ChevronLeft, ChevronRight } from 'lucide-react'
import { useAuthStore } from '../../store/authStore.js'
import OndaLogo from '../ui/OndaLogo.jsx'
import { cn } from '../../utils/cn.js'

const NAV = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Tableau de bord' },
  { to: '/inventory',  icon: Package,         label: 'Stock'            },
  { to: '/serials',    icon: Hash,            label: 'Numéros de série' },
  { to: '/history',    icon: History,         label: 'Historique'       },
]

export default function Sidebar({ collapsed, onToggle }) {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <aside className={cn(
      'fixed left-0 top-0 h-screen z-30 flex flex-col transition-all duration-300 ease-in-out',
      'bg-primary-950 dark:bg-slate-950 border-r border-primary-900/60',
      collapsed ? 'w-[68px]' : 'w-[220px]'
    )}>
      {/* Logo */}
      <div className="px-4 py-5 border-b border-primary-900/40">
        <OndaLogo showText={!collapsed} size={30} />
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-0.5">
        {NAV.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group',
              isActive
                ? 'bg-primary-600 text-white shadow-lg shadow-primary-900/40'
                : 'text-primary-300 hover:bg-primary-800/60 hover:text-white'
            )}
            title={collapsed ? label : undefined}
          >
            <Icon className="w-4.5 h-4.5 flex-shrink-0" size={18} />
            {!collapsed && <span className="truncate">{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* User + Logout */}
      <div className="px-2 py-4 border-t border-primary-900/40 space-y-1">
        {!collapsed && (
          <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-primary-900/40 mb-2">
            <div className="w-7 h-7 rounded-full bg-primary-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {user?.avatar}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-white truncate">{user?.name}</p>
              <p className="text-[10px] text-primary-400 truncate">{user?.role}</p>
            </div>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-primary-400 hover:bg-red-900/30 hover:text-red-400 transition-all"
          title={collapsed ? 'Déconnexion' : undefined}
        >
          <LogOut size={16} className="flex-shrink-0" />
          {!collapsed && 'Déconnexion'}
        </button>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-primary-600 border-2 border-white dark:border-slate-950 flex items-center justify-center text-white hover:bg-primary-700 transition-colors shadow-md"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </aside>
  )
}
