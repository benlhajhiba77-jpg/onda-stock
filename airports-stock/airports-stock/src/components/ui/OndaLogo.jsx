// src/components/ui/OndaLogo.jsx
import React from 'react'

export default function OndaLogo({ className = '', size = 32, showText = true }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Sky / Arc */}
        <circle cx="20" cy="20" r="18" fill="#1d4ed8" />
        {/* Runway lines */}
        <rect x="18.5" y="8" width="3" height="10" rx="1.5" fill="white" opacity="0.9" />
        <rect x="18.5" y="22" width="3" height="10" rx="1.5" fill="white" opacity="0.9" />
        {/* Plane silhouette */}
        <path d="M20 16 L28 21 L20 20 L12 21 Z" fill="white" />
        <path d="M20 18 L23 24 L20 22 L17 24 Z" fill="white" opacity="0.7" />
        {/* Horizon arc */}
        <path d="M8 26 Q20 20 32 26" stroke="white" strokeWidth="1.5" fill="none" opacity="0.5" />
      </svg>
      {showText && (
        <div>
          <div className="text-sm font-bold text-primary-800 dark:text-white leading-tight tracking-wide">ONDA</div>
          <div className="text-[9px] text-primary-600 dark:text-primary-300 leading-tight font-medium uppercase tracking-widest">Aéroports du Maroc</div>
        </div>
      )}
    </div>
  )
}
