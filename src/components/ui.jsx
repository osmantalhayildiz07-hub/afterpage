import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Heart, Play, X, MessageCircle, Wand2, Pause } from 'lucide-react'
import { users, getBook, formatNum } from '../data/mock.js'
import { useApp } from '../App.jsx'

// Basit tohumlu rastgele sayı üreteci: aynı video hep aynı sahneyi çizer
export function rng(seedStr) {
  let h = 1779033703
  for (let i = 0; i < seedStr.length; i++) h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353), (h = (h << 13) | (h >>> 19))
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507)
    h = Math.imul(h ^ (h >>> 13), 3266489909)
    return ((h ^= h >>> 16) >>> 0) / 4294967296
  }
}

export const hexA = (hex, a) => {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`
}

export function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const ref = useRef()
  const [inView, setIn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setIn(true); io.disconnect() } }, { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  )
}

export function Avatar({ userKey, name, hue, size = 36, ring }) {
  const u = userKey ? users[userKey] : null
  const label = (u ? u.name.replace('@', '') : name || '?').trim()
  const h = hue ?? u?.hue ?? 40
  const initials = label.split(/\s+/).length > 1
    ? label.split(/\s+/).map((w) => w[0]).slice(0, 2).join('')
    : label.slice(0, 2)
  return (
    <span
      className="inline-flex items-center justify-center rounded-full font-semibold uppercase shrink-0 select-none"
      style={{
        width: size, height: size, fontSize: size * 0.36,
        background: `linear-gradient(140deg, hsl(${h} 55% 62%), hsl(${(h + 40) % 360} 45% 32%))`,
        color: '#0a0e1a', boxShadow: ring ? `0 0 0 2px ${ring}` : undefined,
      }}
      aria-hidden="true"
    >
      {initials}
    </span>
  )
}

// Karakter avatarı: baş harfler + kitabın renkleri + küçük geometrik süs
export function CharAvatar({ name, theme, i = 0, size = 64 }) {
  const parts = name.replace(/[’'].*$/, '').split(/\s+/).filter((w) => /^[A-ZÇĞİÖŞÜ]/.test(w))
  const ini = (parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : (parts[0] || name).slice(0, 2)).toLocaleUpperCase('tr')
  const angle = 120 + i * 47
  return (
    <span
      className="relative inline-flex items-center justify-center rounded-2xl font-serif font-semibold overflow-hidden shrink-0"
      style={{
        width: size, height: size, fontSize: size * 0.4, color: theme.soft,
        background: `linear-gradient(${angle}deg, ${theme.mid}, ${theme.deep} 70%)`,
        boxShadow: `inset 0 0 0 1px ${hexA(theme.accent, 0.35)}`,
      }}
    >
      <span className="absolute inset-0 opacity-40" style={{ background: `radial-gradient(circle at ${30 + (i * 23) % 50}% 20%, ${hexA(theme.accent, 0.8)}, transparent 55%)` }} />
      <span className="absolute -bottom-3 -right-3 w-10 h-10 rounded-full border opacity-40" style={{ borderColor: theme.soft }} />
      <span className="relative">{ini}</span>
    </span>
  )
}

const patterns = (t) => ({
  arches: `repeating-radial-gradient(circle at 50% 120%, transparent 0 14px, ${hexA(t.accent, 0.22)} 14px 15px)`,
  grid: `repeating-linear-gradient(0deg, transparent 0 13px, ${hexA(t.accent, 0.16)} 13px 14px), repeating-linear-gradient(90deg, transparent 0 13px, ${hexA(t.accent, 0.16)} 13px 14px)`,
  checker: `conic-gradient(${hexA(t.accent, 0.18)} 25%, transparent 0 50%, ${hexA(t.accent, 0.18)} 0 75%, transparent 0) 0 0/22px 22px`,
  waves: `repeating-radial-gradient(circle at 0% 100%, transparent 0 10px, ${hexA(t.accent, 0.22)} 10px 11px)`,
  bolts: `repeating-linear-gradient(135deg, transparent 0 9px, ${hexA(t.accent, 0.18)} 9px 10px), repeating-linear-gradient(45deg, transparent 0 22px, ${hexA(t.accent, 0.1)} 22px 23px)`,
  tiles: `radial-gradient(circle, ${hexA(t.accent, 0.35)} 2px, transparent 2.5px) 0 0/16px 16px, radial-gradient(circle, ${hexA('#2a9d8f', 0.35)} 2px, transparent 2.5px) 8px 8px/16px 16px`,
})

export function BookCover({ book, className = '', small }) {
  const t = book.theme
  return (
    <div
      className={`relative overflow-hidden rounded-[3px_8px_8px_3px] shadow-[6px_10px_30px_rgba(0,0,0,.55)] ${className}`}
      style={{ background: `linear-gradient(160deg, ${t.mid}, ${t.deep} 75%)` }}
    >
      <div className="absolute inset-0" style={{ background: patterns(t)[t.pattern], opacity: 0.9 }} />
      <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/50 to-transparent" />
      <div className="absolute inset-2 rounded-[2px] border" style={{ borderColor: hexA(t.soft, 0.35) }} />
      <div className="relative h-full flex flex-col items-center justify-between text-center px-3 py-4">
        <span className={`${small ? 'text-[9px]' : 'text-[10px]'} tracking-wide`} style={{ color: hexA(t.soft, 0.8) }}>{book.author}</span>
        <span
          className={`${small ? 'w-10 h-10 text-lg' : 'w-14 h-14 text-2xl'} rounded-full flex items-center justify-center font-serif font-semibold`}
          style={{ border: `1px solid ${hexA(t.soft, 0.6)}`, color: t.soft, background: hexA(t.deep, 0.6) }}
        >
          {book.title[0]}
        </span>
        <span className={`font-serif font-semibold leading-[1.05] ${small ? 'text-sm' : 'text-lg'}`} style={{ color: '#f3ead6', textWrap: 'balance' }}>
          {book.title}
        </span>
      </div>
    </div>
  )
}

// Video yerine: yavaşça hareket eden gradyan + basit siluet + film greni + oynat ikonu
export function Scene({ book, seed = 'x', className = '', play = true, playing = false, children }) {
  const t = book.theme
  const s = useMemo(() => {
    const r = rng(seed + book.id)
    const hills = Array.from({ length: 7 }, (_, i) => `${(i / 6) * 100}% ${55 + r() * 30}%`)
    return {
      angle: Math.floor(r() * 360),
      moonX: 15 + r() * 70, moonY: 12 + r() * 25, moonS: 14 + r() * 18,
      hills: `polygon(0% 100%, ${hills.join(', ')}, 100% 100%)`,
      hills2: `polygon(0% 100%, ${Array.from({ length: 9 }, (_, i) => `${(i / 8) * 100}% ${70 + r() * 22}%`).join(', ')}, 100% 100%)`,
      dust: Array.from({ length: 10 }, () => ({ x: r() * 100, y: 40 + r() * 60, d: 4 + r() * 6, del: r() * 6 })),
    }
  }, [seed, book.id])
  return (
    <div className={`relative overflow-hidden isolate ${className}`} style={{ background: t.deep }}>
      <div
        className="absolute inset-0 scene-bg"
        style={{ backgroundImage: `linear-gradient(${s.angle}deg, ${t.deep}, ${t.mid}, ${hexA(t.accent, 0.55)}, ${t.mid}, ${t.deep})` }}
      />
      <div
        className="absolute rounded-full blur-[2px]"
        style={{ left: `${s.moonX}%`, top: `${s.moonY}%`, width: `${s.moonS}%`, aspectRatio: '1', background: `radial-gradient(circle at 40% 40%, ${t.soft}, ${hexA(t.accent, 0.3)} 60%, transparent 70%)`, opacity: 0.8 }}
      />
      <div className="absolute -inset-x-1/4 -top-1/4 h-[150%] scene-light" style={{ background: `linear-gradient(100deg, transparent 35%, ${hexA(t.soft, 0.22)} 50%, transparent 65%)` }} />
      <div className="absolute inset-0 float-slow" style={{ clipPath: s.hills, background: `linear-gradient(to bottom, ${hexA(t.mid, 0.9)}, ${t.deep})` }} />
      <div className="absolute inset-0" style={{ clipPath: s.hills2, background: `linear-gradient(to bottom, ${hexA(t.deep, 0.95)}, #000)` }} />
      {s.dust.map((d, i) => (
        <span key={i} className="dust absolute w-1 h-1 rounded-full" style={{ left: `${d.x}%`, top: `${d.y}%`, background: t.soft, animationDuration: `${d.d}s`, animationDelay: `${d.del}s` }} />
      ))}
      <div className="film-grain" />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,.65))' }} />
      {play && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="w-14 h-14 rounded-full bg-black/35 backdrop-blur-sm border border-white/25 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
            {playing ? <Pause className="w-6 h-6 text-white" /> : <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />}
          </span>
        </div>
      )}
      {children}
    </div>
  )
}

export function LikeButton({ count, vertical, className = '' }) {
  const [liked, setLiked] = useState(false)
  const [pop, setPop] = useState(0)
  const n = count + (liked ? 1 : 0)
  return (
    <button
      type="button"
      onClick={(e) => { e.stopPropagation(); setLiked(!liked); setPop((p) => p + 1) }}
      aria-pressed={liked}
      aria-label={liked ? 'Beğeniyi geri al' : 'Beğen'}
      className={`group/like inline-flex items-center gap-1.5 ${vertical ? 'flex-col' : ''} ${className}`}
    >
      <span key={pop} className={`relative inline-flex ${pop ? 'heart-pop' : ''}`}>
        <Heart className={`w-5 h-5 transition-colors ${liked ? 'text-[#f2557a]' : 'text-current group-hover/like:text-[#f2557a]'}`} fill={liked ? '#f2557a' : 'none'} />
        {liked && pop > 0 && (
          <span className="heart-burst pointer-events-none">
            {[0, 60, 120, 180, 240, 300].map((r) => <span key={r} style={{ '--r': `${r}deg` }} />)}
          </span>
        )}
      </span>
      <span className="text-xs tabular-nums">{formatNum(n)}</span>
    </button>
  )
}

export function VideoCard({ video, onOpen, showBook = true }) {
  const book = getBook(video.bookId)
  return (
    <article
      onClick={() => onOpen(video)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onOpen(video))}
      tabIndex={0}
      role="button"
      aria-label={`${video.title} videosunu aç`}
      className="group cursor-pointer rounded-2xl overflow-hidden bg-ink-850 border border-white/5 hover:border-white/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40"
    >
      <Scene book={book} seed={video.id} className="aspect-[4/5]">
        <div className="absolute top-3 left-3 right-3 flex justify-between items-start gap-2">
          {showBook && (
            <span className="text-[11px] px-2 py-1 rounded-full backdrop-blur bg-black/40 border border-white/10" style={{ color: book.theme.soft }}>
              {book.title}
            </span>
          )}
          <span className="text-[11px] px-2 py-1 rounded-full bg-black/40 backdrop-blur text-white/80 ml-auto">{video.duration} sn</span>
        </div>
        <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent">
          <h3 className="font-serif text-xl leading-tight text-[#f5ecd8]" style={{ textWrap: 'balance' }}>{video.title}</h3>
        </div>
      </Scene>
      <div className="flex items-center justify-between px-4 py-3 text-paper-dim">
        <span className="flex items-center gap-2 text-sm min-w-0">
          <Avatar userKey={video.user} size={24} />
          <span className="truncate">{users[video.user].name}</span>
        </span>
        <LikeButton count={video.likes} />
      </div>
    </article>
  )
}

export function VideoModal({ video, onClose }) {
  const { navigate } = useApp()
  const [playing, setPlaying] = useState(true)
  const book = video && getBook(video.bookId)
  const closeRef = useRef(onClose)
  closeRef.current = onClose
  useEffect(() => {
    if (!video) return
    setPlaying(true)
    const onKey = (e) => e.key === 'Escape' && closeRef.current()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [video])
  if (!video) return null
  return (
    <div className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-0 sm:p-6" role="dialog" aria-modal="true" aria-label={video.title}>
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm page-fade" onClick={onClose} />
      <div className="relative page-fade w-full sm:max-w-4xl max-h-[92vh] overflow-y-auto bg-ink-850 rounded-t-3xl sm:rounded-3xl border border-white/10 shadow-2xl grid md:grid-cols-[1.1fr_1fr]">
        <button onClick={onClose} className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center" aria-label="Kapat">
          <X className="w-5 h-5" />
        </button>
        <button type="button" onClick={() => setPlaying(!playing)} className="group block text-left" aria-label={playing ? 'Duraklat' : 'Oynat'}>
          <Scene book={book} seed={video.id} className="aspect-[4/5] md:aspect-auto md:h-full min-h-[320px]" playing={playing}>
            <div className="absolute bottom-0 inset-x-0 p-4">
              <div className="h-1 rounded-full bg-white/20 overflow-hidden">
                <div
                  key={video.id}
                  className="h-full bg-white/90"
                  style={{ animation: `progress ${video.duration}s linear infinite`, animationPlayState: playing ? 'running' : 'paused' }}
                />
              </div>
              <style>{'@keyframes progress{from{width:0}to{width:100%}}'}</style>
              <p className="mt-2 text-[11px] text-white/70">Önizleme sahnesi · {video.duration} sn · {video.tone}</p>
            </div>
          </Scene>
        </button>
        <div className="p-6 sm:p-8 flex flex-col gap-5">
          <span className="text-xs w-fit px-2.5 py-1 rounded-full border" style={{ color: book.theme.soft, borderColor: hexA(book.theme.accent, 0.5) }}>{book.title} · {book.author}</span>
          <h2 className="font-serif text-3xl leading-tight" style={{ textWrap: 'balance' }}>{video.title}</h2>
          <div className="flex items-center gap-3 text-sm text-paper-dim">
            <Avatar userKey={video.user} size={32} />
            <span>{users[video.user].name}</span>
          </div>
          <div>
            <p className="text-xs uppercase text-paper-faint mb-2">Senaryo</p>
            <p className="font-serif text-lg leading-relaxed text-paper/90 italic">“{video.script}”</p>
          </div>
          <div className="flex items-center gap-5 text-paper-dim mt-auto pt-2">
            <LikeButton count={video.likes} />
            <span className="inline-flex items-center gap-1.5 text-xs"><MessageCircle className="w-5 h-5" />{formatNum(video.comments)}</span>
            <button
              onClick={() => { onClose(); navigate({ page: 'kitap', id: book.id, tab: 'uret' }, { prompt: video.title }) }}
              className="ml-auto inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-ink-900 transition-transform hover:-translate-y-0.5"
              style={{ background: book.theme.soft }}
            >
              <Wand2 className="w-4 h-4" /> Ben de yap
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
