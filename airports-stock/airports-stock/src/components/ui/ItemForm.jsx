// src/components/ui/ItemForm.jsx
import React, { useState, useEffect } from 'react'
import { Modal } from './index.jsx'
import { CATEGORIES, LOCATIONS, SUPPLIERS } from '../../utils/mockData.js'
import { AlertCircle } from 'lucide-react'

const EMPTY = { name: '', ref: '', category: 'Hydraulique', quantity: '', minQty: '', price: '', unit: 'pcs', location: 'Magasin A', supplier: '' }

const rules = {
  name:     v => !v.trim()          ? 'Nom requis'             : v.trim().length < 3 ? 'Minimum 3 caractères' : '',
  ref:      v => !v.trim()          ? 'Référence requise'      : '',
  category: v => !v                 ? 'Catégorie requise'      : '',
  quantity: v => v === ''           ? 'Quantité requise'       : isNaN(v) || +v < 0  ? 'Nombre positif'  : '',
  minQty:   v => v === ''           ? 'Stock min. requis'      : isNaN(v) || +v < 0  ? 'Nombre positif'  : '',
  price:    v => v === ''           ? 'Prix requis'            : isNaN(v) || +v < 0  ? 'Nombre positif'  : '',
  unit:     v => !v.trim()          ? 'Unité requise'          : '',
  location: v => !v                 ? 'Emplacement requis'     : '',
}

function Field({ label, name, type = 'text', value, onChange, onBlur, error, touched, options, required }) {
  const hasErr = error && touched
  return (
    <div>
      <label className="label">{label}{required && <span className="text-red-400 ml-0.5">*</span>}</label>
      {options ? (
        <select name={name} value={value} onChange={onChange} onBlur={onBlur}
          className={`input text-sm ${hasErr ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : ''}`}>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input name={name} type={type} value={value} onChange={onChange} onBlur={onBlur}
          className={`input text-sm ${hasErr ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : ''}`} />
      )}
      {hasErr && (
        <p className="flex items-center gap-1 mt-1 text-[11px] text-red-500">
          <AlertCircle size={11} />{error}
        </p>
      )}
    </div>
  )
}

export default function ItemForm({ open, onClose, onSubmit, initialData }) {
  const [form,    setForm]    = useState(EMPTY)
  const [errors,  setErrors]  = useState({})
  const [touched, setTouched] = useState({})
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (open) {
      setForm(initialData
        ? { ...initialData, quantity: String(initialData.quantity), minQty: String(initialData.minQty), price: String(initialData.price) }
        : EMPTY)
      setErrors({}); setTouched({})
    }
  }, [open, initialData])

  const validate = (f = form) => {
    const errs = {}
    Object.keys(rules).forEach(k => { const e = rules[k](f[k] ?? ''); if (e) errs[k] = e })
    return errs
  }

  const handleChange = e => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (touched[name]) setErrors(er => ({ ...er, [name]: rules[name]?.(value) || '' }))
  }
  const handleBlur = e => {
    const { name, value } = e.target
    setTouched(t => ({ ...t, [name]: true }))
    setErrors(er => ({ ...er, [name]: rules[name]?.(value) || '' }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const allTouched = Object.fromEntries(Object.keys(rules).map(k => [k, true]))
    setTouched(allTouched)
    const errs = validate()
    setErrors(errs)
    if (Object.values(errs).some(Boolean)) return
    setLoading(true)
    await onSubmit({ ...form, quantity: +form.quantity, minQty: +form.minQty, price: +form.price })
    setLoading(false)
  }

  const fp = name => ({ name, value: form[name], onChange: handleChange, onBlur: handleBlur, error: errors[name], touched: touched[name] })

  return (
    <Modal open={open} onClose={onClose} size="lg"
      title={initialData ? 'Modifier l\'article' : 'Nouvel article'}
      subtitle={initialData ? 'Mettez à jour les informations' : 'Ajoutez un article au stock'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <Field label="Désignation" required {...fp('name')} />
          </div>
          <Field label="Référence" required {...fp('ref')} />
          <Field label="Catégorie" required options={CATEGORIES} {...fp('category')} />
          <Field label="Quantité" required type="number" {...fp('quantity')} />
          <Field label="Stock minimum" required type="number" {...fp('minQty')} />
          <Field label="Prix unitaire (MAD)" required type="number" {...fp('price')} />
          <Field label="Unité" required {...fp('unit')} />
          <Field label="Emplacement" required options={LOCATIONS} {...fp('location')} />
          <Field label="Fournisseur" options={SUPPLIERS} {...fp('supplier')} />
        </div>

        <div className="flex gap-3 pt-2 border-t border-slate-100 dark:border-slate-700">
          <button type="button" onClick={onClose} className="btn-secondary flex-1 justify-center">Annuler</button>
          <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center">
            {loading ? 'Enregistrement…' : initialData ? 'Mettre à jour' : 'Ajouter'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
