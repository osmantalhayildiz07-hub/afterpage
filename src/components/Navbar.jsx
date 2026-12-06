import React, { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useApp } from '../App.jsx'
import { Avatar } from './ui.jsx'

export function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
        <path d="M3 5.5c3-1.5 6.5-1.5 9.5.5v15c-3-2-6.5-2-9.5-.5z" fill="#efe4cc" opacity=".9" />
        <path d="M23 5.5c-3-1.5-6.5-1.5-9.5.5v15c3-2 6.5-2 9.5-.5z" fill="#e0a23c" />
        <path d="M16.5 10.5l4 2.5-4 2.5z" fill="#0a0e1a" />
      </svg>
      <span className="font-serif text-2xl font-semibold tracking-tight">Afterpage</span>
    </span>
  )
}

const links = [
  { label: 'Ana sayfa', r: { page: 'home' } },
  { label: 'Kitaplar', r: { page: 'kitaplar' } },
  { label: 'Keşfet', r: { page: 'kesfet' } },
  { label: 'Tanıtım videoları', r: { page: 'tanitim-videolari' } },
]

export default function Navbar() {
  const { route, navigate, showToast } = useApp()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const active = (r) => r.page === route.page || (r.page === 'kitaplar' && route.page === 'kitap')
  const soon = () => showToast('Prototip — yakında!')
  const go = (r) => { setOpen(false); navigate(r) }

  return (
    <header className={`sticky top-0 z-50 transition-colors duration-300 ${scrolled || open ? 'bg-ink-950/85 backdrop-blur-md border-b border-white/5' : 'bg-transparent'}`}>
      <nav className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 flex items-center gap-6">
        <button onClick={() => go({ page: 'home' })} aria-label="Afterpage ana sayfa"><Logo /></button>
        <div className="hidden md:flex items-center gap-1 ml-4">
          {links.map((l) => (
            <button key={l.label} onClick={() => go(l.r)}
              className={`px-3 py-2 rounded-full text-sm transition-colors ${active(l.r) ? 'text-amber-glow' : 'text-paper-dim hover:text-paper'}`}>
              {l.label}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <button onClick={soon} className="hidden sm:inline-flex text-sm px-4 py-2 rounded-full border border-paper/20 hover:border-amber/60 hover:text-amber-glow transition-colors">Giriş yap</button>
          <button onClick={soon} aria-label="Profil" className="rounded-full hover:scale-105 transition-transform"><Avatar name="Sen Okur" hue={38} size={34} ring="rgba(224,162,60,.5)" /></button>
          <button onClick={() => setOpen(!open)} className="md:hidden w-10 h-10 flex items-center justify-center" aria-label="Menü" aria-expanded={open}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-1 page-fade">
          {links.map((l) => (
            <button key={l.label} onClick={() => go(l.r)} className={`text-left px-3 py-3 rounded-xl ${active(l.r) ? 'bg-white/5 text-amber-glow' : 'text-paper-dim'}`}>{l.label}</button>
          ))}
          <button onClick={soon} className="text-left px-3 py-3 rounded-xl text-paper-dim">Giriş yap</button>
        </div>
      )}
    </header>
  )
}
