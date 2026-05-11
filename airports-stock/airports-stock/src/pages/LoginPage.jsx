// src/pages/LoginPage.jsx
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, AlertCircle, Lock, Mail } from 'lucide-react'
import { useAuthStore } from '../store/authStore.js'
import { authApi } from '../services/api.js'
import OndaLogo from '../components/ui/OndaLogo.jsx'
import toast from 'react-hot-toast'

function StrengthBar({ pwd }) {
  const score = Math.min(4, Math.floor(pwd.length / 3))
  const colors = ['', 'bg-red-500', 'bg-amber-400', 'bg-emerald-400', 'bg-emerald-500']
  if (!pwd) return null
  return (
    <div className="flex gap-1 mt-1.5">
      {[1,2,3,4].map(i => (
        <div key={i} className={`flex-1 h-0.5 rounded-full transition-all duration-300 ${i <= score ? colors[score] : 'bg-slate-200 dark:bg-slate-700'}`} />
      ))}
    </div>
  )
}

const validators = {
  email:    v => !v.trim() ? 'Email requis' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Email invalide' : '',
  password: v => !v ? 'Mot de passe requis' : v.length < 6 ? 'Minimum 6 caractères' : '',
}

export default function LoginPage() {
  const { setAuth } = useAuthStore()
  const navigate    = useNavigate()

  const [form,    setForm]    = useState({ email: '', password: '' })
  const [errors,  setErrors]  = useState({ email: '', password: '' })
  const [touched, setTouched] = useState({ email: false, password: false })
  const [showPwd, setShowPwd] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = field => e => {
    const v = e.target.value
    setForm(f => ({ ...f, [field]: v }))
    if (touched[field]) setErrors(err => ({ ...err, [field]: validators[field](v) }))
  }
  const handleBlur = field => () => {
    setTouched(t => ({ ...t, [field]: true }))
    setErrors(err => ({ ...err, [field]: validators[field](form[field]) }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const newErrors = { email: validators.email(form.email), password: validators.password(form.password) }
    setErrors(newErrors); setTouched({ email: true, password: true })
    if (newErrors.email || newErrors.password) return
    setLoading(true)
    try {
      const { user, token } = await authApi.login(form.email, form.password)
      setAuth(user, token)
      toast.success(`Bienvenue, ${user.name} !`)
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.message)
      setErrors({ email: ' ', password: ' ' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex" style={{ background: '#0f1f3d' }}>
      {/* Left panel - branding */}
      <div className="hidden lg:flex flex-col justify-between w-[45%] p-12"
        style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 60%, #3b82f6 100%)' }}>
        <OndaLogo size={36} />
        <div>
          <h2 className="text-4xl font-bold text-white leading-tight mb-4">
            Gestion des<br />Pièces de Rechange
          </h2>
          <p className="text-blue-200 text-base leading-relaxed">
            Plateforme de gestion intégrée du stock des pièces de rechange pour les aéroports du Maroc.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4">
            {[
              { label: 'Aéroports', value: '23' },
              { label: 'Articles', value: '2,400+' },
              { label: 'Techniciens', value: '180' },
              { label: 'Opérations/j', value: '340' },
            ].map(s => (
              <div key={s.label} className="bg-white/10 backdrop-blur rounded-xl p-4">
                <p className="text-2xl font-bold text-white">{s.value}</p>
                <p className="text-blue-200 text-sm mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-blue-300 text-xs">© 2025 ONDA — Office National des Aéroports</p>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center p-6"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(29,78,216,0.15) 0%, transparent 60%), #0f1f3d' }}>
        {/* Grid overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-20"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.04) 1px,transparent 1px)', backgroundSize: '40px 40px' }} />

        <div className="relative w-full max-w-[360px]">
          <div className="lg:hidden mb-8 flex justify-center">
            <OndaLogo size={36} />
          </div>

          <div className="rounded-2xl p-7 border" style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.09)' }}>
            <div className="mb-7">
              <h1 className="text-xl font-bold text-white">Connexion</h1>
              <p className="text-sm text-blue-300 mt-1">Accédez à votre espace de gestion</p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Email */}
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-widest mb-1.5" style={{ color: 'rgba(255,255,255,0.4)' }}>
                  Adresse email
                </label>
                <div className="relative">
                  <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40" style={{ color: '#93c5fd' }} />
                  <input
                    type="email" value={form.email}
                    onChange={handleChange('email')} onBlur={handleBlur('email')}
                    placeholder="vous@onda.ma" autoComplete="email"
                    className={`w-full pl-9 pr-4 py-2.5 rounded-xl text-sm text-white placeholder-white/20 outline-none transition-all ${errors.email && touched.email ? 'border-red-500/60' : 'border-white/10 focus:border-blue-400/60'}`}
                    style={{ background: 'rgba(255,255,255,0.05)', border: '0.5px solid' }}
                  />
                </div>
                {touched.email && errors.email?.trim() && (
                  <p className="flex items-center gap-1 mt-1.5 text-[11px] text-red-400">
                    <AlertCircle size={11} />{errors.email}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-widest mb-1.5" style={{ color: 'rgba(255,255,255,0.4)' }}>
                  Mot de passe
                </label>
                <div className="relative">
                  <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40" style={{ color: '#93c5fd' }} />
                  <input
                    type={showPwd ? 'text' : 'password'} value={form.password}
                    onChange={handleChange('password')} onBlur={handleBlur('password')}
                    placeholder="••••••••" autoComplete="current-password"
                    className={`w-full pl-9 pr-10 py-2.5 rounded-xl text-sm text-white placeholder-white/20 outline-none transition-all ${errors.password && touched.password ? 'border-red-500/60' : 'border-white/10 focus:border-blue-400/60'}`}
                    style={{ background: 'rgba(255,255,255,0.05)', border: '0.5px solid' }}
                  />
                  <button type="button" onClick={() => setShowPwd(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 opacity-30 hover:opacity-60 transition-opacity" style={{ color: '#93c5fd' }}>
                    {showPwd ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
                <StrengthBar pwd={form.password} />
                {touched.password && errors.password?.trim() && (
                  <p className="flex items-center gap-1 mt-1.5 text-[11px] text-red-400">
                    <AlertCircle size={11} />{errors.password}
                  </p>
                )}
              </div>

              <button type="submit" disabled={loading}
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-2">
                {loading ? (
                  <><svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" /></svg>Connexion…</>
                ) : 'Se connecter'}
              </button>
            </form>

            <div className="mt-5 pt-5 border-t flex flex-col gap-1" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
              <p className="text-[11px] text-center mb-2" style={{ color: 'rgba(255,255,255,0.25)' }}>Comptes de démonstration</p>
              {[
                { email: 'ahmed@onda.ma', role: 'Admin' },
                { email: 'sara@onda.ma',  role: 'Gestionnaire' },
              ].map(u => (
                <button key={u.email} onClick={() => setForm({ email: u.email, password: 'admin123' })}
                  className="flex items-center justify-between px-3 py-2 rounded-lg transition-colors text-left"
                  style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.06)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}>
                  <span className="text-[11px] font-mono" style={{ color: 'rgba(255,255,255,0.5)' }}>{u.email}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: 'rgba(59,130,246,0.2)', color: '#93c5fd' }}>{u.role}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
