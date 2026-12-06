import React, { useMemo, useState } from 'react'
import { MessagesSquare, Clapperboard, Search, Users } from 'lucide-react'
import { books, GENRES, formatNum } from '../data/mock.js'
import { BookCover } from '../components/ui.jsx'
import { useApp } from '../App.jsx'

const SORTS = [
  { k: 'default', label: 'Raf sırası' },
  { k: 'discussions', label: 'En çok tartışılan' },
  { k: 'videos', label: 'En çok video üretilen' },
]

export default function Shelf() {
  const { navigate } = useApp()
  const [genre, setGenre] = useState('Tümü')
  const [sort, setSort] = useState('default')
  const [q, setQ] = useState('')

  const list = useMemo(() => {
    const norm = (s) => s.toLocaleLowerCase('tr')
    let l = books.filter((b) => (genre === 'Tümü' || b.genre === genre) && (!q || norm(b.title + ' ' + b.author).includes(norm(q))))
    if (sort !== 'default') l = [...l].sort((a, b) => b.stats[sort] - a.stats[sort])
    return l
  }, [genre, sort, q])

  const chip = (on) => `h-10 px-4 rounded-full text-sm border transition-colors whitespace-nowrap ${on ? 'bg-amber text-ink-900 border-amber font-medium' : 'border-white/15 text-paper-dim hover:border-white/35 hover:text-paper'}`

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-10 pb-24">
      <header className="max-w-2xl">
        <p className="font-serif italic text-amber-glow text-lg">Kitap rafı</p>
        <h1 className="font-serif text-5xl sm:text-6xl font-semibold leading-[1.02] mt-1">Hangi dünyaya girmek istersin?</h1>
        <p className="text-paper-dim mt-4 text-lg">Her kitabın kendi karakterleri, mekânları ve görsel dili var. Bir kapak seç; tartışmalar ve sahneler seni bekliyor.</p>
      </header>

      <div className="mt-10 flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap" role="group" aria-label="Türe göre filtrele">
          {['Tümü', ...GENRES].map((g) => <button key={g} onClick={() => setGenre(g)} className={chip(genre === g)} aria-pressed={genre === g}>{g}</button>)}
        </div>
        <div className="flex gap-2 flex-wrap items-center">
          <label className="relative">
            <span className="sr-only">Kitap ara</span>
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-paper-faint" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Kitap ya da yazar ara" className="h-10 w-56 rounded-full bg-ink-850 border border-white/10 pl-9 pr-4 text-base sm:text-sm outline-none focus:border-amber/60" />
          </label>
          <div className="flex gap-1 p-1 rounded-full bg-ink-850 border border-white/10 overflow-x-auto no-scrollbar max-w-full" role="group" aria-label="Sırala">
            {SORTS.map((s) => (
              <button key={s.k} onClick={() => setSort(s.k)} aria-pressed={sort === s.k}
                className={`h-8 px-3 rounded-full text-xs whitespace-nowrap transition-colors ${sort === s.k ? 'bg-paper text-ink-900 font-medium' : 'text-paper-dim hover:text-paper'}`}>{s.label}</button>
            ))}
          </div>
        </div>
      </div>

      {list.length === 0 ? (
        <div className="mt-16 text-center text-paper-dim py-20 rounded-3xl border border-dashed border-white/10">
          <p className="font-serif text-2xl text-paper">Bu rafta henüz kitap yok.</p>
          <p className="mt-2">Başka bir tür seç ya da aramayı temizle.</p>
          <button onClick={() => { setGenre('Tümü'); setQ('') }} className="mt-5 text-amber-glow underline underline-offset-4">Filtreleri sıfırla</button>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {list.map((b, i) => (
            <div key={b.id} className="page-fade flex flex-col" style={{ animationDelay: `${i * 60}ms` }}>
              <div className="h-[250px] flex items-end justify-center px-3">
                <button onClick={() => navigate({ page: 'kitap', id: b.id })} className="group relative w-full max-w-[160px]" aria-label={`${b.title} dünyasını aç`}>
                  <BookCover book={b} className="h-[220px] transition-transform duration-300 group-hover:-translate-y-3 group-hover:rotate-[-1.5deg]" />
                  {sort !== 'default' && (
                    <span className="absolute -top-3 -right-2 w-8 h-8 rounded-full bg-amber text-ink-900 font-serif font-bold flex items-center justify-center shadow-lg">{i + 1}</span>
                  )}
                </button>
              </div>
              <div className="h-4 bg-gradient-to-b from-[#5a412a] to-[#2d2015] border-b-4 border-black/40" aria-hidden="true" />
              <div className="px-3 pt-4 pb-10">
                <span className="text-[11px] px-2 py-0.5 rounded-full border" style={{ borderColor: b.theme.accent + '80', color: b.theme.soft }}>{b.genre}</span>
                <h2 className="font-serif text-xl font-semibold leading-tight mt-2">{b.title}</h2>
                <p className="text-sm text-paper-dim">{b.author}</p>
                <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2 text-xs text-paper-faint">
                  <span className="inline-flex items-center gap-1" title="Aktif okur"><Users className="w-3.5 h-3.5" />{formatNum(b.stats.readers)}</span>
                  <span className={`inline-flex items-center gap-1 ${sort === 'discussions' ? 'text-amber-glow' : ''}`} title="Tartışma"><MessagesSquare className="w-3.5 h-3.5" />{formatNum(b.stats.discussions)}</span>
                  <span className={`inline-flex items-center gap-1 ${sort === 'videos' ? 'text-amber-glow' : ''}`} title="Video"><Clapperboard className="w-3.5 h-3.5" />{formatNum(b.stats.videos)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
