import React from 'react'
import { Instagram, Youtube, Twitter, Music2 } from 'lucide-react'
import { Logo } from './Navbar.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink-950 paper-grain">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-12 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-3 text-paper-dim max-w-sm font-serif text-lg italic">Kitabı bitirdin. Hikâye bitmek zorunda değil.</p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-paper-dim">
          <span className="text-paper font-medium mb-1">Afterpage</span>
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-amber-glow w-fit">Hakkımızda</a>
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-amber-glow w-fit">İletişim</a>
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-amber-glow w-fit">Yayıncılar için</a>
          <a href="#tanitim-videolari" className="hover:text-amber-glow w-fit">Tanıtım videoları</a>
        </div>
        <div>
          <span className="text-paper font-medium text-sm">Bizi takip et</span>
          <div className="flex gap-2 mt-3">
            {[[Instagram, 'Instagram'], [Music2, 'TikTok'], [Youtube, 'YouTube'], [Twitter, 'X']].map(([I, n]) => (
              <a key={n} href="#" onClick={(e) => e.preventDefault()} aria-label={n}
                className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-paper-dim hover:text-amber-glow hover:border-amber/50 hover:-translate-y-0.5 transition-all">
                <I className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row gap-2 justify-between text-xs text-paper-faint">
          <span>© 2026 Afterpage</span>
          <span className="italic font-serif text-sm">Bu bir prototiptir. Gösterilen içerikler temsilidir.</span>
        </div>
      </div>
    </footer>
  )
}
