import React, { useEffect, useRef, useState } from 'react'
import { MessageCircle, Wand2, ChevronUp, ChevronDown, Share2, BookOpen } from 'lucide-react'
import { videos, getBook, users, formatNum } from '../data/mock.js'
import { Scene, Avatar, LikeButton, hexA } from '../components/ui.jsx'
import { useApp } from '../App.jsx'

// Akış sırası: öne çıkanlar önce, sonra diğerleri karışık
const feed = [...videos.filter((v) => v.featured), ...videos.filter((v) => !v.featured)]

function FeedCard({ v, active }) {
  const { navigate, showToast } = useApp()
  const book = getBook(v.bookId)
  const t = book.theme
  return (
    <article className="relative h-full snap-start snap-always sm:py-3">
      <Scene book={book} seed={v.id} play={false} className="h-full sm:rounded-3xl">
        {/* ilerleme çubuğu */}
        <div className="absolute top-0 inset-x-0 h-1 bg-white/15 sm:mx-4 sm:mt-3 sm:rounded-full overflow-hidden">
          {active && <div key={v.id} className="h-full bg-white/90" style={{ animation: `feedprog ${v.duration}s linear infinite` }} />}
        </div>
        <button onClick={() => navigate({ page: 'kitap', id: book.id })}
          className="absolute top-5 left-4 inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full backdrop-blur bg-black/40 border border-white/15 hover:bg-black/60" style={{ color: t.soft }}>
          <BookOpen className="w-3.5 h-3.5" />{book.title}
        </button>
        <span className="absolute top-5 right-4 text-[11px] px-2 py-1 rounded-full bg-black/40 text-white/80">{v.tone} · {v.duration} sn</span>

        <div className="absolute inset-x-0 bottom-0 pt-24 pb-6 pl-4 pr-20 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
          <p className="flex items-center gap-2 text-sm text-white/90"><Avatar userKey={v.user} size={28} />{users[v.user].name}</p>
          <h2 className="font-serif text-2xl sm:text-[28px] leading-tight mt-3 text-[#f5ecd8]" style={{ textWrap: 'balance' }}>{v.title}</h2>
          <p className="text-sm text-white/70 mt-2 line-clamp-3">{v.script}</p>
        </div>

        <div className="absolute right-3 bottom-8 flex flex-col items-center gap-5 text-white">
          <LikeButton count={v.likes} vertical className="drop-shadow" />
          <button onClick={() => showToast('Yorumlar prototipte henüz kapalı.')} className="flex flex-col items-center gap-1.5" aria-label="Yorumlar">
            <MessageCircle className="w-5 h-5" /><span className="text-xs tabular-nums">{formatNum(v.comments)}</span>
          </button>
          <button onClick={() => showToast('Bağlantı kopyalandı! (Prototip)')} className="flex flex-col items-center gap-1.5" aria-label="Paylaş">
            <Share2 className="w-5 h-5" /><span className="text-xs">Paylaş</span>
          </button>
          <button onClick={() => navigate({ page: 'kitap', id: book.id, tab: 'uret' }, { prompt: v.title, scrollTabs: true })}
            className="flex flex-col items-center gap-1.5" aria-label="Ben de yap">
            <span className="w-11 h-11 rounded-full flex items-center justify-center text-ink-900 shadow-lg transition-transform hover:scale-110" style={{ background: t.soft, boxShadow: `0 6px 20px ${hexA(t.accent, 0.5)}` }}>
              <Wand2 className="w-5 h-5" />
            </span>
            <span className="text-xs font-medium">Ben de yap</span>
          </button>
        </div>
      </Scene>
    </article>
  )
}

export default function Explore() {
  const box = useRef()
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = box.current
    const cards = [...el.children]
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(cards.indexOf(e.target))), { root: el, threshold: 0.6 })
    cards.forEach((c) => io.observe(c))
    const onKey = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); go(e.key === 'ArrowDown' ? 1 : -1) }
    }
    window.addEventListener('keydown', onKey)
    return () => { io.disconnect(); window.removeEventListener('keydown', onKey) }
  }, [])

  const go = (d) => {
    const el = box.current
    el.scrollBy({ top: d * el.clientHeight, behavior: 'smooth' })
  }

  return (
    <div className="relative max-w-[1240px] mx-auto sm:px-6 flex justify-center gap-8">
      <style>{'@keyframes feedprog{from{width:0}to{width:100%}}'}</style>
      <aside className="hidden lg:block w-64 pt-10 shrink-0">
        <p className="font-serif italic text-amber-glow text-lg">Keşfet</p>
        <h1 className="font-serif text-4xl font-semibold leading-tight mt-1">Okurların hayal ettikleri</h1>
        <p className="text-paper-dim text-sm mt-3 leading-relaxed">Kaydır, izle, beğen. Bir fikir hoşuna giderse “Ben de yap” ile aynı kitabın dünyasında kendi versiyonunu üret.</p>
        <p className="text-paper-faint text-xs mt-6">İpucu: ↑ ↓ tuşlarıyla gezinebilirsin.</p>
      </aside>
      <div ref={box} className="no-scrollbar w-full sm:max-w-[440px] h-[calc(100dvh-64px-44px)] overflow-y-auto snap-y snap-mandatory overscroll-contain">
        {feed.map((v, i) => <FeedCard key={v.id} v={v} active={i === active} />)}
      </div>
      <div className="hidden sm:flex flex-col justify-center gap-3 w-12 lg:w-64 shrink-0">
        <button onClick={() => go(-1)} disabled={active === 0} className="w-12 h-12 rounded-full border border-white/15 flex items-center justify-center hover:border-white/40 disabled:opacity-30" aria-label="Önceki video"><ChevronUp className="w-5 h-5" /></button>
        <span className="w-12 text-center text-xs text-paper-faint tabular-nums">{active + 1}/{feed.length}</span>
        <button onClick={() => go(1)} disabled={active === feed.length - 1} className="w-12 h-12 rounded-full border border-white/15 flex items-center justify-center hover:border-white/40 disabled:opacity-30" aria-label="Sonraki video"><ChevronDown className="w-5 h-5" /></button>
      </div>
    </div>
  )
}
