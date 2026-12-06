import React, { useEffect, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import { BookOpen, MessagesSquare, Sparkles, Clapperboard, Play, Users, Megaphone, BarChart3, ArrowRight, Check } from 'lucide-react'
import HeroCanvas from '../components/HeroCanvas.jsx'
import { Reveal, VideoCard, VideoModal, hexA } from '../components/ui.jsx'
import { books, videos, steps, formatNum } from '../data/mock.js'
import { useApp } from '../App.jsx'

const stepIcons = { oku: BookOpen, tartis: MessagesSquare, hayal: Sparkles, uret: Clapperboard, izle: Play }

function SectionTitle({ kicker, title, text, center }) {
  return (
    <Reveal className={`mb-10 ${center ? 'text-center mx-auto' : ''} max-w-2xl`}>
      {kicker && <p className="text-amber-glow font-serif italic text-lg mb-2">{kicker}</p>}
      <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-[1.05]" style={{ textWrap: 'balance' }}>{title}</h2>
      {text && <p className="mt-4 text-paper-dim text-base sm:text-lg">{text}</p>}
    </Reveal>
  )
}

export function Spine({ book, onClick, h = 230, w = 54, i = 0 }) {
  const t = book.theme
  return (
    <button
      onClick={onClick}
      aria-label={`${book.title} kitap dünyasını aç`}
      className="group relative shrink-0 rounded-t-[3px] transition-transform duration-300 ease-out hover:-translate-y-5 focus-visible:-translate-y-5"
      style={{ height: h, width: w }}
    >
      <span className="absolute inset-0 rounded-t-[3px] shadow-[inset_-6px_0_10px_rgba(0,0,0,.45),inset_4px_0_6px_rgba(255,255,255,.08)]"
        style={{ background: `linear-gradient(90deg, ${t.deep}, ${t.mid} 35%, ${t.mid} 65%, ${t.deep})` }} />
      <span className="absolute inset-x-0 top-4 h-[3px]" style={{ background: hexA(t.accent, 0.8) }} />
      <span className="absolute inset-x-0 top-6 h-px" style={{ background: hexA(t.accent, 0.6) }} />
      <span className="absolute inset-x-0 bottom-6 h-[3px]" style={{ background: hexA(t.accent, 0.8) }} />
      <span className="spine absolute inset-0 flex items-center justify-center font-serif font-semibold text-[14px] leading-none px-1 py-9 overflow-hidden whitespace-nowrap"
        style={{ color: '#f3ead6' }}>
        {book.spine}
      </span>
      <span className="pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs bg-paper text-ink-900 px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
        {book.author}
      </span>
    </button>
  )
}

const decor = [
  { h: 200, w: 30, c: '#2a2f3e' }, { h: 176, w: 40, c: '#3a3226' }, { h: 214, w: 26, c: '#23283a' },
  { h: 190, w: 36, c: '#30261f' }, { h: 168, w: 44, c: '#1f2a2a' },
]

function Waitlist({ role, setRole }) {
  const [form, setForm] = useState({ name: '', email: '' })
  const [err, setErr] = useState({})
  const [done, setDone] = useState(false)
  const btn = useRef()
  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (form.name.trim().length < 2) er.name = 'Adını yazar mısın?'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = 'Geçerli bir e-posta adresi gir.'
    setErr(er)
    if (Object.keys(er).length) return
    setDone(true)
    const r = btn.current?.getBoundingClientRect()
    const origin = r ? { x: (r.left + r.width / 2) / window.innerWidth, y: (r.top + r.height / 2) / window.innerHeight } : { y: 0.6 }
    const colors = ['#e0a23c', '#efe4cc', '#b3263a', '#b394f0', '#3aa3cf']
    try {
      confetti({ particleCount: 120, spread: 80, origin, colors, disableForReducedMotion: true })
      setTimeout(() => confetti({ particleCount: 60, angle: 60, spread: 60, origin: { x: 0, y: 0.7 }, colors, disableForReducedMotion: true }), 200)
      setTimeout(() => confetti({ particleCount: 60, angle: 120, spread: 60, origin: { x: 1, y: 0.7 }, colors, disableForReducedMotion: true }), 300)
    } catch { /* konfeti çalışmazsa sorun değil */ }
  }
  if (done)
    return (
      <div className="page-fade text-center py-10" role="status">
        <span className="mx-auto w-16 h-16 rounded-full bg-amber/15 border border-amber/40 flex items-center justify-center"><Check className="w-8 h-8 text-amber-glow" /></span>
        <h3 className="font-serif text-3xl mt-5">Listedesin, {form.name.trim().split(' ')[0]}!</h3>
        <p className="text-paper-dim mt-3 max-w-md mx-auto">
          {role === 'okur' ? 'İlk kitap dünyaları açıldığında sana haber vereceğiz. O zamana kadar yarım kalan kitabını bitir.' : 'Yayıncı ekibimiz kısa süre içinde seninle iletişime geçecek. Hangi kitabın dünyasını kurmak istediğini düşünmeye başlayabilirsin.'}
        </p>
        <p className="text-xs text-paper-faint mt-4">(Prototip: hiçbir veri gönderilmedi.)</p>
        <button onClick={() => { setDone(false); setForm({ name: '', email: '' }) }} className="mt-6 text-sm text-amber-glow underline underline-offset-4">Başka bir kayıt ekle</button>
      </div>
    )
  const field = 'w-full h-12 rounded-xl bg-ink-950/60 border px-4 text-base text-paper placeholder:text-paper-faint/60 outline-none focus:border-amber/70 transition-colors'
  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <label className="grid gap-2 text-sm">
          <span>İsim</span>
          <input id="wl-name" className={`${field} ${err.name ? 'border-red-400/70' : 'border-white/10'}`} placeholder="Ör. Defne Yılmaz" value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" />
          {err.name && <span className="text-red-300 text-xs">{err.name}</span>}
        </label>
        <label className="grid gap-2 text-sm">
          <span>E-posta</span>
          <input id="wl-email" type="email" className={`${field} ${err.email ? 'border-red-400/70' : 'border-white/10'}`} placeholder="defne@ornek.com" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" />
          {err.email && <span className="text-red-300 text-xs">{err.email}</span>}
        </label>
      </div>
      <fieldset className="grid gap-2 text-sm">
        <legend className="mb-2">Okur musun, yayıncı mısın?</legend>
        <div className="grid grid-cols-2 gap-3">
          {[['okur', 'Okurum', 'Okumayı, tartışmayı ve hayal etmeyi seviyorum.'], ['yayinci', 'Yayıncı / yazarım', 'Kitabımın etrafında topluluk kurmak istiyorum.']].map(([v, l, d]) => (
            <label key={v} className={`cursor-pointer rounded-xl border p-4 transition-colors ${role === v ? 'border-amber/70 bg-amber/10' : 'border-white/10 hover:border-white/25'}`}>
              <input type="radio" name="role" value={v} checked={role === v} onChange={() => setRole(v)} className="sr-only" />
              <span className="font-medium flex items-center gap-2">
                <span className={`w-4 h-4 rounded-full border-2 ${role === v ? 'border-amber-glow bg-amber-glow shadow-[inset_0_0_0_2px_#0e1322]' : 'border-paper-faint'}`} />{l}
              </span>
              <span className="block text-xs text-paper-dim mt-1.5 leading-relaxed">{d}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <button ref={btn} type="submit" className="h-12 rounded-full bg-amber text-ink-900 font-semibold hover:bg-amber-glow transition-all hover:-translate-y-0.5 shadow-lg shadow-amber/20">
        Bekleme listesine katıl
      </button>
    </form>
  )
}

export default function Home({ extra }) {
  const { navigate } = useApp()
  const [open, setOpen] = useState(null)
  const [role, setRole] = useState('okur')
  const featured = videos.filter((v) => v.featured)

  const toWaitlist = (r) => {
    if (r) setRole(r)
    document.getElementById('bekleme')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  useEffect(() => { if (extra?.section) setTimeout(() => toWaitlist(), 50) }, [extra])

  return (
    <>
      {/* HERO */}
      <section className="relative -mt-16 pt-16 min-h-[92vh] flex items-center overflow-hidden bg-[radial-gradient(ellipse_at_top,#131a2c,#05070d_70%)]">
        <HeroCanvas />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/90 via-ink-950/50 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-900 to-transparent pointer-events-none" />
        <div className="relative max-w-[1240px] w-full mx-auto px-4 sm:px-6 py-20">
          <div className="max-w-2xl page-fade">
            <p className="font-serif italic text-amber-glow text-xl mb-5">Afterpage</p>
            <h1 className="font-serif font-semibold text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.98] tracking-tight" style={{ textWrap: 'balance' }}>
              Kitabı bitirdin. <span className="italic text-paper-dim">Hikâye bitmek zorunda değil.</span>
            </h1>
            <p className="mt-7 text-lg text-paper-dim max-w-xl leading-relaxed">
              Sevdiğin kitabın dünyasına gir, okurlarla tartış ve “Ya şöyle olsaydı?” sorunu kitabın kendi karakterleri, mekânları ve atmosferiyle kısa bir sahneye dönüştür.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button onClick={() => toWaitlist()} className="h-12 px-6 rounded-full bg-amber text-ink-900 font-semibold hover:bg-amber-glow transition-all hover:-translate-y-0.5 shadow-lg shadow-amber/25">
                Bekleme listesine katıl
              </button>
              <button onClick={() => navigate({ page: 'kitap', id: 'dracula' })} className="h-12 px-6 rounded-full border border-paper/30 hover:border-paper/70 inline-flex items-center gap-2 transition-all hover:-translate-y-0.5">
                Demoyu keşfet <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-12 flex gap-8 text-sm text-paper-dim">
              <span><b className="block font-serif text-3xl text-paper font-semibold">6</b>kitap dünyası</span>
              <span><b className="block font-serif text-3xl text-paper font-semibold">15 B+</b>“what if” sahnesi</span>
              <span><b className="block font-serif text-3xl text-paper font-semibold">68 B</b>okur</span>
            </div>
          </div>
        </div>
      </section>

      {/* NASIL ÇALIŞIR */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 py-24">
        <SectionTitle kicker="Döngü" title="Okuduğun yerden başlar, yine okumaya döner." />
        <ol className="relative grid gap-8 md:grid-cols-5 md:gap-4">
          <span className="hidden md:block absolute top-8 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-amber/40 to-transparent" />
          {steps.map((s, i) => {
            const I = stepIcons[s.key]
            return (
              <Reveal as="li" key={s.key} delay={i * 140} className="relative flex md:flex-col md:items-center md:text-center gap-4">
                <span className="relative z-10 w-16 h-16 shrink-0 rounded-2xl bg-ink-850 border border-amber/30 flex items-center justify-center shadow-[0_0_30px_rgba(224,162,60,.12)]">
                  <I className="w-7 h-7 text-amber-glow" />
                </span>
                <span>
                  <span className="block font-serif text-2xl font-semibold">{s.title}</span>
                  <span className="block text-paper-dim text-sm mt-1 leading-relaxed md:max-w-[200px] md:mx-auto">{s.text}</span>
                </span>
              </Reveal>
            )
          })}
        </ol>
      </section>

      {/* RAF */}
      <section className="py-20 bg-ink-950/60 paper-grain">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle kicker="Kitap rafı" title="Bir kitap seç, dünyasına adım at." />
            <Reveal className="mb-10">
              <button onClick={() => navigate({ page: 'kitaplar' })} className="text-amber-glow inline-flex items-center gap-2 hover:gap-3 transition-all">Tüm raf <ArrowRight className="w-4 h-4" /></button>
            </Reveal>
          </div>
          <Reveal>
            <div className="overflow-x-auto no-scrollbar pt-14 -mt-14">
              <div className="flex items-end gap-1.5 px-2 min-w-max mx-auto w-fit">
                {decor.slice(0, 2).map((d, i) => <span key={'a' + i} className="rounded-t-[3px] opacity-60" style={{ height: d.h, width: d.w, background: `linear-gradient(90deg,#0004,${d.c},#0004)` }} />)}
                {books.map((b, i) => (
                  <Spine key={b.id} book={b} i={i} h={[236, 214, 250, 224, 242, 206][i]} w={[56, 62, 52, 66, 50, 70][i]} onClick={() => navigate({ page: 'kitap', id: b.id })} />
                ))}
                {decor.slice(2).map((d, i) => <span key={'b' + i} className="rounded-t-[3px] opacity-60" style={{ height: d.h, width: d.w, background: `linear-gradient(90deg,#0004,${d.c},#0004)` }} />)}
                <span className="self-end ml-2 mb-0 w-10 h-44 rounded-sm bg-gradient-to-r from-[#3a2a1c] to-[#2a1e14] -skew-x-[14deg] origin-bottom opacity-70" aria-hidden="true" />
              </div>
              <div className="h-4 rounded-sm bg-gradient-to-b from-[#5a412a] to-[#2d2015] shadow-[0_14px_30px_rgba(0,0,0,.6)] min-w-max" />
            </div>
          </Reveal>
          <p className="text-sm text-paper-faint mt-5">Kitabın üzerine gel, sonra dünyasına girmek için tıkla.</p>
        </div>
      </section>

      {/* ÖNE ÇIKANLAR */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 py-24">
        <SectionTitle kicker="Topluluktan öne çıkanlar" title="Bu hafta en çok izlenen “Ya şöyle olsaydı?” sahneleri" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((v, i) => (
            <Reveal key={v.id} delay={(i % 3) * 100}><VideoCard video={v} onOpen={setOpen} /></Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <button onClick={() => navigate({ page: 'kesfet' })} className="h-12 px-6 rounded-full border border-paper/25 hover:border-amber/60 hover:text-amber-glow transition-colors inline-flex items-center gap-2">
            Akışta izlemeye devam et <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* TANITIM VİDEOLARI */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 pb-24">
        <Reveal className="rounded-3xl overflow-hidden border border-amber/20 bg-[radial-gradient(ellipse_at_80%_20%,#3a2412,#0e1322_70%)] p-8 sm:p-12 flex flex-col md:flex-row gap-8 md:items-center justify-between">
          <div className="max-w-2xl">
            <p className="font-serif italic text-amber-glow text-lg mb-2">Tanıtım videoları</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-[1.05]" style={{ textWrap: 'balance' }}>Kapağından açılan, sinematik kitap fragmanları.</h2>
            <p className="mt-4 text-paper-dim text-lg">Kitabın kapağı açılıyor, sayfalarından dünyası yükseliyor. QR kodla ya da sosyal medyada paylaşılacak dikey fragmanlar.</p>
          </div>
          <button onClick={() => navigate({ page: 'tanitim-videolari' })} className="shrink-0 h-12 px-6 rounded-full bg-amber text-ink-900 font-semibold hover:bg-amber-glow transition-all hover:-translate-y-0.5 inline-flex items-center gap-2">
            Fragmanlara git <ArrowRight className="w-4 h-4" />
          </button>
        </Reveal>
      </section>

      {/* YAYINCILAR */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#efe4cc,#e2d3b2)] text-ink-900">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-24 grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <Reveal>
              <p className="font-serif italic text-amber-deep text-lg mb-2">Yayıncılar ve yazarlar için</p>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-[1.05]" style={{ textWrap: 'balance' }}>Kitabınızın etrafında yaşayan bir topluluk kurun.</h2>
            </Reveal>
            <div className="mt-10 grid gap-6">
              {[
                [Users, 'Okur etkileşimi', 'Kitap bittikten sonra da okurlar dünyanızda kalır, tartışır ve birbirini yeni okumalara yönlendirir.'],
                [Megaphone, 'Kullanıcı üretimli pazarlama', 'Her “what if” sahnesi, kitabınızı hiç duymamış bir izleyiciye ulaşan küçük bir fragmandır.'],
                [BarChart3, 'Okur içgörüleri', 'Hangi karakterin sevildiğini, hangi sahnenin tartışıldığını ve okurların nerede bıraktığını görün.'],
              ].map(([I, t, d], i) => (
                <Reveal key={t} delay={i * 120} className="flex gap-4">
                  <span className="w-12 h-12 shrink-0 rounded-xl bg-ink-900 text-amber-glow flex items-center justify-center"><I className="w-5 h-5" /></span>
                  <span><b className="block text-lg">{t}</b><span className="text-ink-700/90 leading-relaxed">{d}</span></span>
                </Reveal>
              ))}
            </div>
            <Reveal delay={300}>
              <button onClick={() => toWaitlist('yayinci')} className="mt-10 h-12 px-6 rounded-full bg-ink-900 text-paper font-semibold hover:-translate-y-0.5 transition-transform inline-flex items-center gap-2">
                Bizimle iletişime geçin <ArrowRight className="w-4 h-4" />
              </button>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <div className="rounded-3xl bg-ink-900 text-paper p-6 sm:p-8 shadow-2xl shadow-ink-900/40 rotate-[-1deg]">
              <div className="flex items-center justify-between">
                <span className="font-serif text-2xl">Yayıncı paneli</span>
                <span className="text-xs text-paper-faint">Örnek · Dracula · son 30 gün</span>
              </div>
              <div className="grid grid-cols-3 gap-3 mt-6">
                {[['12,8 B', 'aktif okur', '+18%'], ['3,2 B', 'üretilen sahne', '+42%'], ['1,4 B', 'tartışma', '+9%']].map(([n, l, ch]) => (
                  <div key={l} className="rounded-xl bg-white/5 p-3">
                    <b className="font-serif text-2xl sm:text-3xl block">{n}</b>
                    <span className="text-[11px] text-paper-dim block">{l}</span>
                    <span className="text-[11px] text-emerald-300">{ch}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-paper-dim mt-6 mb-3">En çok sahneye alınan karakterler</p>
              {[['Mina Harker', 82], ['Kont Dracula', 74], ['Van Helsing', 51], ['Renfield', 38]].map(([n, v]) => (
                <div key={n} className="grid grid-cols-[110px_1fr_36px] items-center gap-3 text-sm py-1.5">
                  <span className="truncate">{n}</span>
                  <span className="h-2 rounded-full bg-white/10 overflow-hidden"><span className="block h-full rounded-full bg-gradient-to-r from-[#8e1a2c] to-[#e48a95]" style={{ width: v + '%' }} /></span>
                  <span className="text-right tabular-nums text-paper-dim">{v}%</span>
                </div>
              ))}
              <p className="text-[11px] text-paper-faint mt-4">Gösterilen veriler temsilidir.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* BEKLEME LİSTESİ */}
      <section id="bekleme" className="scroll-mt-20 max-w-[1240px] mx-auto px-4 sm:px-6 py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] items-start">
          <SectionTitle kicker="Bekleme listesi" title="İlk sayfayı birlikte çevirelim."
            text="Afterpage henüz bir prototip. İlk kitap dünyaları açıldığında haber almak ve kapalı betaya katılmak için listeye yazıl." />
          <Reveal className="rounded-3xl border border-white/10 bg-ink-850/80 p-6 sm:p-8 paper-grain">
            <Waitlist role={role} setRole={setRole} />
          </Reveal>
        </div>
      </section>

      <VideoModal video={open} onClose={() => setOpen(null)} />
    </>
  )
}
