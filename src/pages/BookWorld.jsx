import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Users, MessagesSquare, Clapperboard, ArrowBigUp, MessageCircle, ChevronLeft, Wand2, Share2, RefreshCw, MapPin, Palette, Eye, Send, Feather, Sparkles, Check } from 'lucide-react'
import { getBook, videos, discussions, users, TONES, formatNum } from '../data/mock.js'
import { Scene, BookCover, CharAvatar, Avatar, VideoCard, VideoModal, hexA, LikeButton } from '../components/ui.jsx'
import { useApp } from '../App.jsx'

const TABS = [
  { k: 'dunya', label: 'Dünya' },
  { k: 'tartismalar', label: 'Tartışmalar' },
  { k: 'videolar', label: 'What If Videoları' },
  { k: 'uret', label: 'Üret' },
]

const tagStyle = {
  Spoiler: 'bg-red-500/15 text-red-300 border-red-400/30',
  Teori: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
  'What if fikri': 'bg-amber/15 text-amber-glow border-amber/40',
}

function Tag({ t }) {
  return <span className={`text-[11px] px-2 py-0.5 rounded-full border whitespace-nowrap ${tagStyle[t]}`}>{t}</span>
}

/* ---------------- DÜNYA ---------------- */
function WorldTab({ book, goGenerate }) {
  const t = book.theme
  return (
    <div className="grid gap-14">
      <section>
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold">Dünya paketi</h2>
            <p className="text-paper-dim mt-2 max-w-2xl">Bu paket, üretilen her sahnede karakterlerin, mekânların ve atmosferin kitaba sadık ve birbirine tutarlı görünmesini sağlar.</p>
          </div>
          <span className="text-xs text-paper-faint">{book.characters.length} karakter · {book.places.length} mekân</span>
        </div>
        <h3 className="text-sm text-paper-dim mb-3 flex items-center gap-2"><Feather className="w-4 h-4" style={{ color: t.accent }} />Karakterler</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {book.characters.map((c, i) => (
            <article key={c.id} className="group rounded-2xl border border-white/8 bg-white/[0.03] p-5 flex gap-4 transition-all hover:-translate-y-1 hover:bg-white/[0.05]" style={{ borderColor: hexA(t.accent, 0.18) }}>
              <CharAvatar name={c.name} theme={t} i={i} />
              <div className="min-w-0 flex-1">
                <h4 className="font-serif text-xl font-semibold leading-tight">{c.name}</h4>
                <p className="text-xs mt-0.5" style={{ color: t.soft }}>{c.role}</p>
                <p className="text-sm text-paper-dim mt-2 leading-relaxed">{c.desc}</p>
                <button onClick={() => goGenerate({ chars: [c.id] })} className="mt-3 text-xs inline-flex items-center gap-1.5 opacity-80 hover:opacity-100" style={{ color: t.soft }}>
                  <Wand2 className="w-3.5 h-3.5" /> Bu karakterle üret
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-sm text-paper-dim mb-3 flex items-center gap-2"><MapPin className="w-4 h-4" style={{ color: t.accent }} />Mekânlar</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {book.places.map((p) => (
            <article key={p.id} className="rounded-2xl overflow-hidden border bg-white/[0.03] transition-transform hover:-translate-y-1" style={{ borderColor: hexA(t.accent, 0.18) }}>
              <Scene book={book} seed={'place' + p.id} play={false} className="h-32">
                <span className="absolute bottom-2 left-3 font-serif text-xl text-[#f5ecd8] drop-shadow">{p.name}</span>
              </Scene>
              <p className="text-sm text-paper-dim p-4 leading-relaxed">{p.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border p-6 bg-white/[0.03]" style={{ borderColor: hexA(t.accent, 0.18) }}>
          <h3 className="text-sm text-paper-dim mb-4 flex items-center gap-2"><Palette className="w-4 h-4" style={{ color: t.accent }} />Renk paleti</h3>
          <div className="flex rounded-xl overflow-hidden h-20">
            {book.style.palette.map((c) => <span key={c} className="flex-1 group relative" style={{ background: c }} title={c} />)}
          </div>
          <div className="flex justify-between mt-2 text-[11px] text-paper-faint font-mono">
            {book.style.palette.map((c) => <span key={c}>{c.slice(1)}</span>)}
          </div>
        </div>
        <div className="rounded-2xl border p-6 bg-white/[0.03]" style={{ borderColor: hexA(t.accent, 0.18) }}>
          <h3 className="text-sm text-paper-dim mb-4 flex items-center gap-2"><Sparkles className="w-4 h-4" style={{ color: t.accent }} />Atmosfer kelimeleri</h3>
          <div className="flex flex-wrap gap-2">
            {book.style.words.map((w) => <span key={w} className="font-serif text-lg px-3 py-1 rounded-full border" style={{ borderColor: hexA(t.accent, 0.4), color: t.soft }}>{w}</span>)}
          </div>
        </div>
        <div className="rounded-2xl border p-6 bg-white/[0.03]" style={{ borderColor: hexA(t.accent, 0.18) }}>
          <h3 className="text-sm text-paper-dim mb-4 flex items-center gap-2"><Eye className="w-4 h-4" style={{ color: t.accent }} />Görsel stil notları</h3>
          <ul className="grid gap-3 text-sm text-paper-dim leading-relaxed">
            {book.style.notes.map((n) => <li key={n} className="pl-4 relative"><span className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full" style={{ background: t.accent }} />{n}</li>)}
          </ul>
        </div>
      </section>
    </div>
  )
}

/* ---------------- TARTIŞMALAR ---------------- */
function Votes({ n }) {
  const [v, setV] = useState(0)
  return (
    <button onClick={(e) => { e.stopPropagation(); setV(v ? 0 : 1) }} aria-pressed={!!v} aria-label="Oy ver"
      className={`flex flex-col items-center w-12 shrink-0 rounded-xl py-2 transition-colors ${v ? '' : 'text-paper-dim hover:bg-white/5'}`}
      style={v ? { background: 'color-mix(in srgb, var(--accent) 22%, transparent)', color: 'var(--soft)' } : undefined}>
      <ArrowBigUp className={`w-6 h-6 transition-transform ${v ? '-translate-y-0.5' : ''}`} fill={v ? 'currentColor' : 'none'} />
      <span className="text-sm font-semibold tabular-nums">{n + v}</span>
    </button>
  )
}

function DiscussionsTab({ book, goGenerate }) {
  const wrap = useRef()
  const list = discussions.filter((d) => d.bookId === book.id)
  const [openId, setOpenId] = useState(null)
  const [filter, setFilter] = useState('Tümü')
  const [reveal, setReveal] = useState({})
  const [mine, setMine] = useState({})
  const [draft, setDraft] = useState('')
  const d = list.find((x) => x.id === openId)
  useEffect(() => {
    const el = wrap.current
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [openId])
  const shown = list.filter((x) => filter === 'Tümü' || x.tags.includes(filter))

  if (d) {
    const hidden = d.tags.includes('Spoiler') && !reveal[d.id]
    const comments = [...d.comments, ...(mine[d.id] || [])]
    return (
      <div ref={wrap} className="max-w-3xl page-fade scroll-mt-40">
        <button onClick={() => setOpenId(null)} className="inline-flex items-center gap-1 text-sm text-paper-dim hover:text-paper mb-6"><ChevronLeft className="w-4 h-4" />Tüm tartışmalar</button>
        <article className="rounded-2xl border bg-white/[0.03] p-6" style={{ borderColor: hexA(book.theme.accent, 0.25) }}>
          <div className="flex gap-4">
            <Votes n={d.votes} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap gap-1.5 mb-2">{d.tags.map((t) => <Tag key={t} t={t} />)}</div>
              <h2 className="font-serif text-3xl font-semibold leading-tight">{d.title}</h2>
              <p className="text-xs text-paper-faint mt-2 flex items-center gap-2"><Avatar userKey={d.user} size={20} />{users[d.user].name} · {d.ago}</p>
              <div className="relative mt-4">
                <p className={`text-paper/90 leading-relaxed text-[17px] transition-all ${hidden ? 'blur-md select-none' : ''}`}>{d.body}</p>
                {hidden && (
                  <button onClick={() => setReveal({ ...reveal, [d.id]: true })} className="absolute inset-0 flex items-center justify-center">
                    <span className="px-4 py-2 rounded-full bg-ink-950/90 border border-red-400/40 text-sm text-red-200">Spoiler içerir · göstermek için dokun</span>
                  </button>
                )}
              </div>
              <button onClick={() => goGenerate({ prompt: d.whatIf })}
                className="mt-6 inline-flex items-center gap-2 h-11 px-5 rounded-full font-semibold text-ink-900 hover:-translate-y-0.5 transition-transform"
                style={{ background: book.theme.soft }}>
                <Wand2 className="w-4 h-4" /> Bu fikri videoya çevir
              </button>
            </div>
          </div>
        </article>
        <h3 className="mt-10 mb-4 text-paper-dim text-sm">{comments.length} yorum</h3>
        <ul className="grid gap-3">
          {comments.map((c, i) => (
            <li key={i} className="rounded-2xl bg-white/[0.03] border border-white/5 p-5 flex gap-3 page-fade">
              <Avatar userKey={c.user} name={c.user} size={34} hue={c.user === 'sen' ? 38 : undefined} />
              <div className="min-w-0 flex-1">
                <p className="text-sm"><b className="font-medium">{users[c.user]?.name || '@sen'}</b> <span className="text-paper-faint text-xs">· {c.ago}</span></p>
                <p className="text-paper-dim mt-1 leading-relaxed">{c.text}</p>
                <div className="mt-2 text-paper-faint"><LikeButton count={c.likes} /></div>
              </div>
            </li>
          ))}
        </ul>
        <form className="mt-4 flex gap-2" onSubmit={(e) => {
          e.preventDefault(); if (!draft.trim()) return
          setMine({ ...mine, [d.id]: [...(mine[d.id] || []), { user: 'sen', text: draft.trim(), likes: 0, ago: 'şimdi' }] }); setDraft('')
        }}>
          <label className="sr-only" htmlFor="yorum">Yorum yaz</label>
          <input id="yorum" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Fikrini ekle…" className="flex-1 h-12 rounded-full bg-ink-850 border border-white/10 px-5 text-base outline-none focus:border-[var(--accent)]" />
          <button className="w-12 h-12 rounded-full flex items-center justify-center text-ink-900" style={{ background: book.theme.soft }} aria-label="Gönder"><Send className="w-4 h-4" /></button>
        </form>
      </div>
    )
  }

  return (
    <div ref={wrap} className="scroll-mt-40">
      <div className="flex flex-wrap gap-2 mb-6">
        {['Tümü', 'Teori', 'What if fikri', 'Spoiler'].map((f) => (
          <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
            className={`h-9 px-4 rounded-full text-sm border transition-colors ${filter === f ? 'text-ink-900 font-medium border-transparent' : 'border-white/15 text-paper-dim hover:text-paper'}`}
            style={filter === f ? { background: book.theme.soft } : undefined}>{f}</button>
        ))}
      </div>
      {shown.length === 0 && <p className="text-paper-dim py-10">Bu etiketle henüz bir başlık açılmadı. İlk sen aç!</p>}
      <ul className="grid gap-3">
        {shown.map((x) => (
          <li key={x.id}>
            <div role="button" tabIndex={0} onClick={() => setOpenId(x.id)} onKeyDown={(e) => e.key === 'Enter' && setOpenId(x.id)}
              className="w-full text-left rounded-2xl border border-white/8 bg-white/[0.03] hover:bg-white/[0.06] p-4 sm:p-5 flex gap-4 items-start cursor-pointer transition-all hover:-translate-y-0.5">
              <Votes n={x.votes} />
              <div className="min-w-0 flex-1">
                <h3 className="font-serif text-xl sm:text-2xl font-semibold leading-snug">{x.title}</h3>
                <div className="flex flex-wrap items-center gap-2 mt-2 text-xs text-paper-faint">
                  {x.tags.map((t) => <Tag key={t} t={t} />)}
                  <span>{users[x.user].name} · {x.ago}</span>
                </div>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-sm text-paper-dim shrink-0 mt-1"><MessageCircle className="w-4 h-4" />{x.comments.length + Math.floor(x.votes / 4)}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ---------------- VİDEOLAR ---------------- */
function VideosTab({ book }) {
  const [open, setOpen] = useState(null)
  const [sort, setSort] = useState('pop')
  const list = useMemo(() => {
    const l = videos.filter((v) => v.bookId === book.id)
    return sort === 'pop' ? [...l].sort((a, b) => b.likes - a.likes) : [...l].reverse()
  }, [book.id, sort])
  return (
    <div>
      <div className="flex justify-between items-center mb-6 gap-3 flex-wrap">
        <p className="text-paper-dim">{formatNum(book.stats.videos)} sahne üretildi · öne çıkanlar</p>
        <div className="flex gap-1 p-1 rounded-full bg-ink-850 border border-white/10">
          {[['pop', 'Popüler'], ['new', 'Yeni']].map(([k, l]) => (
            <button key={k} onClick={() => setSort(k)} className={`h-8 px-4 rounded-full text-xs ${sort === k ? 'bg-paper text-ink-900 font-medium' : 'text-paper-dim'}`}>{l}</button>
          ))}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((v) => <VideoCard key={v.id} video={v} onOpen={setOpen} showBook={false} />)}
      </div>
      <VideoModal video={open} onClose={() => setOpen(null)} />
    </div>
  )
}

/* ---------------- ÜRET ---------------- */
const STAGES = ['Senaryo yazılıyor...', 'Karakterler sahneye alınıyor...', 'Işıklar ayarlanıyor...', 'Son kurgu yapılıyor...']
const TONE_LINES = {
  Gerilim: 'Müzik susar; yalnızca nefesler ve uzaktan gelen tek bir ses duyulur.',
  Komedi: 'Zamanlama kusursuz: herkes aynı anda yanlış kapıyı açar ve kimse bozuntuya vermez.',
  Romantik: 'Işık yumuşar, kamera iki el arasındaki küçük boşluğa odaklanır.',
  Epik: 'Kamera geri çekilir; manzara, karakterleri yutacak kadar büyür ve müzik yükselir.',
}

function buildShots(book, prompt, chars, place, tone, dur) {
  const names = chars.map((c) => c.name)
  const who = names.length > 1 ? names.slice(0, -1).join(', ') + ' ve ' + names[names.length - 1] : names[0]
  const w = book.style.words
  const shots = [
    { t: '0–5 sn', text: `${place.name}. ${place.desc} Ekranda tek satır: “${prompt}”` },
    { t: dur === 15 ? '5–12 sn' : '5–18 sn', text: `${who} kadraja girer. ${TONE_LINES[tone]}` },
    { t: dur === 15 ? '12–15 sn' : '18–30 sn', text: `Kapanış: ${w[0].toLocaleLowerCase('tr')} ve ${w[1].toLocaleLowerCase('tr')} arasında son bir bakış. Ekran kararır, kitabın sayfası çevrilir.` },
  ]
  return shots
}

function GenerateTab({ book, preset }) {
  const { showToast, navigate } = useApp()
  const t = book.theme
  const [prompt, setPrompt] = useState(preset.prompt || '')
  const [chars, setChars] = useState(preset.chars || [])
  const [place, setPlace] = useState(book.places[0].id)
  const [tone, setTone] = useState('Gerilim')
  const [dur, setDur] = useState(15)
  const [phase, setPhase] = useState('form')
  const [stage, setStage] = useState(0)
  const [credits, setCredits] = useState(4)
  const [err, setErr] = useState('')
  const [result, setResult] = useState(null)
  const [shared, setShared] = useState(false)
  const timers = useRef([])
  const top = useRef()

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const toggleChar = (id) => setChars((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]))

  const run = () => {
    if (credits <= 0) return
    if (!chars.length) { setErr('Sahneye en az bir karakter al.'); return }
    setErr('')
    const finalPrompt = prompt.trim() || book.promptPlaceholder
    if (!prompt.trim()) setPrompt(finalPrompt)
    setPhase('loading'); setStage(0); setShared(false)
    top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    timers.current.forEach(clearTimeout)
    timers.current = [1000, 2000, 3000].map((ms, i) => setTimeout(() => setStage(i + 1), ms))
    timers.current.push(setTimeout(() => {
      const cs = book.characters.filter((c) => chars.includes(c.id))
      const pl = book.places.find((p) => p.id === place)
      setResult({ seed: 'gen' + Date.now(), prompt: finalPrompt, cs, pl, tone, dur, shots: buildShots(book, finalPrompt, cs, pl, tone, dur) })
      setCredits((c) => c - 1)
      setPhase('done')
    }, 4100))
  }

  const chip = (on) => `h-10 px-4 rounded-full text-sm border transition-all ${on ? 'text-ink-900 font-medium border-transparent' : 'border-white/15 text-paper-dim hover:border-white/35 hover:text-paper'}`
  const onStyle = (on) => (on ? { background: t.soft } : undefined)

  return (
    <div ref={top} className="scroll-mt-32 grid gap-8 lg:grid-cols-[1fr_1fr] items-start">
      {/* Form */}
      <div className={`grid gap-7 ${phase === 'loading' ? 'opacity-50 pointer-events-none' : ''}`}>
        <div>
          <label htmlFor="whatif" className="font-serif text-2xl font-semibold block">Ya ... olsaydı?</label>
          <p className="text-sm text-paper-dim mt-1">Sorunu yaz; boş bırakırsan örnek soruyla üretiriz.</p>
          <textarea id="whatif" rows={3} value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder={book.promptPlaceholder} maxLength={160}
            className="mt-3 w-full rounded-2xl bg-ink-850 border border-white/10 p-4 text-base font-serif text-lg outline-none focus:border-[var(--accent)] resize-none" />
          <p className="text-right text-xs text-paper-faint">{prompt.length}/160</p>
        </div>
        <fieldset>
          <legend className="text-sm text-paper-dim mb-3">Karakterler <span className="text-paper-faint">(birden fazla seçebilirsin)</span></legend>
          <div className="flex flex-wrap gap-2">
            {book.characters.map((c) => (
              <button key={c.id} type="button" onClick={() => toggleChar(c.id)} aria-pressed={chars.includes(c.id)} className={chip(chars.includes(c.id)) + ' inline-flex items-center gap-1.5'} style={onStyle(chars.includes(c.id))}>
                {chars.includes(c.id) && <Check className="w-3.5 h-3.5" />}{c.name}
              </button>
            ))}
          </div>
          {err && <p className="text-red-300 text-sm mt-2" role="alert">{err}</p>}
        </fieldset>
        <fieldset>
          <legend className="text-sm text-paper-dim mb-3">Mekân</legend>
          <div className="flex flex-wrap gap-2">
            {book.places.map((p) => <button key={p.id} type="button" onClick={() => setPlace(p.id)} aria-pressed={place === p.id} className={chip(place === p.id)} style={onStyle(place === p.id)}>{p.name}</button>)}
          </div>
        </fieldset>
        <div className="grid sm:grid-cols-[1fr_auto] gap-7">
          <fieldset>
            <legend className="text-sm text-paper-dim mb-3">Ton</legend>
            <div className="flex flex-wrap gap-2">
              {TONES.map((x) => <button key={x} type="button" onClick={() => setTone(x)} aria-pressed={tone === x} className={chip(tone === x)} style={onStyle(tone === x)}>{x}</button>)}
            </div>
          </fieldset>
          <fieldset>
            <legend className="text-sm text-paper-dim mb-3">Süre</legend>
            <div className="flex gap-1 p-1 rounded-full bg-ink-850 border border-white/10 w-fit">
              {[15, 30].map((x) => <button key={x} type="button" onClick={() => setDur(x)} aria-pressed={dur === x} className={`h-8 px-4 rounded-full text-sm ${dur === x ? 'text-ink-900 font-medium' : 'text-paper-dim'}`} style={onStyle(dur === x)}>{x} sn</button>)}
            </div>
          </fieldset>
        </div>
        <div>
          <button onClick={run} disabled={credits <= 0}
            className="w-full h-14 rounded-full font-semibold text-ink-900 text-lg inline-flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 disabled:opacity-40 disabled:hover:translate-y-0 shadow-lg"
            style={{ background: `linear-gradient(90deg, ${t.soft}, ${t.accent})`, boxShadow: `0 10px 30px ${hexA(t.accent, 0.3)}` }}>
            <Wand2 className="w-5 h-5" /> Sahneyi üret
          </button>
          <div className="mt-4 flex items-center gap-3 text-sm text-paper-dim">
            <span>Kalan üretim hakkı: <b className="text-paper tabular-nums">{credits}/5</b></span>
            <span className="flex gap-1 flex-1 max-w-[140px]">
              {[0, 1, 2, 3, 4].map((i) => <span key={i} className="h-1.5 flex-1 rounded-full" style={{ background: i < credits ? t.accent : 'rgba(255,255,255,.12)' }} />)}
            </span>
          </div>
          {credits <= 0 && <p className="text-sm mt-2" style={{ color: t.soft }}>Bu ayki üretim hakların bitti. Tam sürümde topluluğa katkı verdikçe yeni hak kazanacaksın.</p>}
        </div>
      </div>

      {/* Önizleme */}
      <div className="lg:sticky lg:top-36">
        {phase === 'form' && (
          <div className="rounded-3xl border border-dashed aspect-[4/5] sm:aspect-video lg:aspect-[4/5] flex flex-col items-center justify-center text-center p-8" style={{ borderColor: hexA(t.accent, 0.35) }}>
            <span className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: hexA(t.accent, 0.15) }}><Clapperboard className="w-7 h-7" style={{ color: t.soft }} /></span>
            <p className="font-serif text-2xl mt-5">Sahnen burada belirecek</p>
            <p className="text-sm text-paper-dim mt-2 max-w-xs">Karakterlerini ve mekânını seç. Dünya paketi, görüntünün {book.title} atmosferine sadık kalmasını sağlar.</p>
          </div>
        )}
        {phase === 'loading' && (
          <div className="rounded-3xl overflow-hidden border border-white/10 page-fade">
            <Scene book={book} seed={'loading' + stage} play={false} className="aspect-[4/5] sm:aspect-video lg:aspect-[4/5]">
              <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex flex-col items-center justify-center p-8 text-center">
                <span className="w-16 h-16 rounded-full border-2 border-white/15 spin-slow" style={{ borderTopColor: t.soft }} />
                <p className="font-serif text-2xl mt-6 text-[#f5ecd8]" aria-live="polite">{STAGES[stage]}</p>
                <ul className="mt-5 grid gap-1.5 text-sm text-left">
                  {STAGES.map((s, i) => (
                    <li key={s} className={`flex items-center gap-2 transition-opacity ${i <= stage ? 'opacity-100' : 'opacity-30'}`}>
                      {i < stage ? <Check className="w-4 h-4" style={{ color: t.soft }} /> : <span className="w-4 h-4 rounded-full border border-white/40" />}
                      <span className="text-white/85">{s}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 w-full max-w-xs h-1.5 rounded-full bg-white/15 overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-1000 ease-linear" style={{ width: `${((stage + 1) / STAGES.length) * 100}%`, background: t.soft }} />
                </div>
              </div>
            </Scene>
          </div>
        )}
        {phase === 'done' && result && (
          <div className="rounded-3xl overflow-hidden border border-white/10 bg-ink-850 page-fade">
            <Scene book={book} seed={result.seed} className="aspect-[4/5] sm:aspect-video lg:aspect-[4/5] group">
              <div className="absolute top-3 left-3 flex gap-2">
                <span className="text-[11px] px-2 py-1 rounded-full bg-black/45 text-white/85">{result.dur} sn · {result.tone}</span>
                <span className="text-[11px] px-2 py-1 rounded-full bg-black/45" style={{ color: t.soft }}>Yeni üretim</span>
              </div>
              <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-black/85 to-transparent">
                <p className="font-serif text-2xl leading-tight text-[#f5ecd8]" style={{ textWrap: 'balance' }}>{result.prompt}</p>
                <p className="text-xs text-white/70 mt-1">{result.cs.map((c) => c.name).join(' · ')} — {result.pl.name}</p>
              </div>
            </Scene>
            <div className="p-5">
              <p className="text-xs text-paper-faint mb-3">Çekim planı</p>
              <ol className="grid gap-3">
                {result.shots.map((s) => (
                  <li key={s.t} className="grid grid-cols-[72px_1fr] gap-3 text-sm">
                    <span className="tabular-nums whitespace-nowrap font-medium" style={{ color: t.soft }}>{s.t}</span>
                    <span className="text-paper-dim leading-relaxed">{s.text}</span>
                  </li>
                ))}
              </ol>
              <div className="flex flex-wrap gap-2 mt-6">
                <button onClick={() => { setShared(true); showToast('Sahnen Keşfet akışına eklendi! (Prototip)') }} disabled={shared}
                  className="h-11 px-5 rounded-full font-semibold text-ink-900 inline-flex items-center gap-2 disabled:opacity-60" style={{ background: t.soft }}>
                  {shared ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}{shared ? 'Paylaşıldı' : 'Paylaş'}
                </button>
                <button onClick={run} disabled={credits <= 0} className="h-11 px-5 rounded-full border border-white/20 hover:border-white/50 inline-flex items-center gap-2 disabled:opacity-40">
                  <RefreshCw className="w-4 h-4" /> Yeniden üret
                </button>
                {shared && <button onClick={() => navigate({ page: 'kesfet' })} className="h-11 px-4 text-sm underline underline-offset-4 text-paper-dim hover:text-paper">Akışa git</button>}
              </div>
            </div>
          </div>
        )}
        <p className="text-[11px] text-paper-faint mt-3 text-center">Prototip: gerçek bir yapay zekâ üretimi yapılmaz, sahne temsilidir.</p>
      </div>
    </div>
  )
}

/* ---------------- SAYFA ---------------- */
export default function BookWorld({ id, tab, extra }) {
  const { navigate } = useApp()
  const book = getBook(id)
  const t = book.theme
  const tabsRef = useRef()
  const [preset, setPreset] = useState({ prompt: extra?.prompt, chars: extra?.chars })
  const [genKey, setGenKey] = useState(0)

  useEffect(() => {
    if (extra?.prompt || extra?.chars) { setPreset({ prompt: extra.prompt, chars: extra.chars }); setGenKey((k) => k + 1) }
    if (extra?.scrollTabs) setTimeout(() => tabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
  }, [extra])

  const setTab = (k, ext = {}) => {
    navigate({ page: 'kitap', id, tab: k }, ext)
    const top = tabsRef.current?.getBoundingClientRect().top
    if (top !== undefined && (top < 0 || top > window.innerHeight * 0.6)) tabsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const goGenerate = (p) => setTab('uret', p)

  return (
    <div style={{ '--accent': t.accent, '--soft': t.soft, background: `linear-gradient(to bottom, ${t.deep} 0, ${t.deep} 640px, #0a0e1a 1700px)` }}>
      {/* Banner */}
      <section className="relative -mt-16">
        <Scene book={book} seed={'banner'} play={false} className="h-[560px] sm:h-[520px]">
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-black/30 to-black/40" style={{ '--bg': t.deep }} />
        </Scene>
        <div className="absolute inset-0 pt-16">
          <div className="max-w-[1240px] mx-auto h-full px-4 sm:px-6 flex items-end pb-10 gap-8">
            <BookCover book={book} className="hidden md:block w-44 h-64 shrink-0 rotate-[-2deg]" />
            <div className="min-w-0 max-w-3xl">
              <button onClick={() => navigate({ page: 'kitaplar' })} className="text-sm text-white/70 hover:text-white inline-flex items-center gap-1 mb-4"><ChevronLeft className="w-4 h-4" />Kitap rafı</button>
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="text-xs px-2.5 py-1 rounded-full border" style={{ color: t.soft, borderColor: hexA(t.accent, 0.6), background: hexA(t.deep, 0.5) }}>{book.genre}</span>
                <span className="text-xs px-2.5 py-1 rounded-full bg-black/30 text-white/80">{book.year}</span>
              </div>
              <h1 className="font-serif text-5xl sm:text-7xl font-semibold leading-[0.95] text-[#f5ecd8]" style={{ textWrap: 'balance' }}>{book.title}</h1>
              <p className="font-serif italic text-xl mt-2" style={{ color: t.soft }}>{book.author} — {book.tagline}</p>
              <p className="text-white/80 mt-4 leading-relaxed max-w-2xl line-clamp-4 sm:line-clamp-none">{book.summary}</p>
              <div className="flex flex-wrap gap-6 sm:gap-10 mt-6">
                {[[Users, book.stats.readers, 'aktif okur'], [MessagesSquare, book.stats.discussions, 'tartışma'], [Clapperboard, book.stats.videos, 'video']].map(([I, n, l]) => (
                  <span key={l} className="flex items-center gap-3">
                    <I className="w-5 h-5" style={{ color: t.soft }} />
                    <span><b className="font-serif text-2xl font-semibold text-[#f5ecd8] block leading-none">{formatNum(n)}</b><span className="text-xs text-white/60">{l}</span></span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sekmeler */}
      <div ref={tabsRef} className="sticky top-16 z-30 scroll-mt-16 backdrop-blur-md border-b border-white/5" style={{ background: hexA(t.deep, 0.85) }}>
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 flex gap-1 overflow-x-auto no-scrollbar" role="tablist">
          {TABS.map((x) => (
            <button key={x.k} role="tab" aria-selected={tab === x.k} onClick={() => setTab(x.k)}
              className={`relative h-14 px-3 sm:px-4 text-sm whitespace-nowrap transition-colors inline-flex items-center gap-1.5 ${tab === x.k ? 'text-[#f5ecd8] font-medium' : 'text-paper-dim hover:text-paper'}`}>
              {x.k === 'uret' && <Wand2 className="w-4 h-4" style={{ color: t.soft }} />}
              {x.k === 'videolar' ? <><span className="sm:hidden">Videolar</span><span className="hidden sm:inline">{x.label}</span></> : x.label}
              {tab === x.k && <span className="absolute left-3 right-3 bottom-0 h-0.5 rounded-full" style={{ background: t.accent }} />}
            </button>
          ))}
        </div>
      </div>

      <div key={tab} className="max-w-[1240px] mx-auto px-4 sm:px-6 py-12 pb-24 page-fade">
        {tab === 'dunya' && <WorldTab book={book} goGenerate={goGenerate} />}
        {tab === 'tartismalar' && <DiscussionsTab book={book} goGenerate={goGenerate} />}
        {tab === 'videolar' && <VideosTab book={book} />}
        {tab === 'uret' && <GenerateTab key={genKey} book={book} preset={preset} />}
      </div>
    </div>
  )
}
