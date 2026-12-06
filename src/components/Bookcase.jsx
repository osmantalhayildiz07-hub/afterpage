import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { trailers } from '../data/trailers.js'
import { createPortal } from 'react-dom'
import '../fragman.css'

// Fragman Kitaplığı: kitap sırtına tıklayınca fragmanı oynayan ceviz kitaplık.
const COLORS = ['#8e2b25', '#b5562a', '#b8862b', '#2f5440', '#6b2f4a', '#5f6b2e', '#24585a', '#6e3b22', '#a64c5a', '#3a2a22']
const FILL = ['#5b1f1b', '#2a3d32', '#6a4a1e', '#3b2433', '#23383a', '#4a2a18', '#56482a', '#2b2b33', '#6e2f22', '#38432a', '#4b1d2b', '#1f3346', '#7a5a2a', '#3a2a22', '#8a4a3e', '#4f6478', '#7d6a4a', '#5e6b52', '#a08c64', '#6d3b4a']
const PAPER = ['#cdbf9e', '#b9a27a', '#9fb0b4', '#c49a72', '#a9b38e', '#d2b48c']

const hash = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h }
const rng = (seed) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296 }
const videoSrc = (b) => (b.video ? (/^https?:\/\//.test(b.video) ? b.video : `fragmanlar/${b.video}`) : '')

function spineOf(b, narrow) {
  const t = b.title
  const w = Math.round(Math.min(74, Math.max(46, 30 + t.length * 1.4)) * (narrow ? 0.85 : 1))
  const h = Math.round((205 + (hash(b.id) % 50)) * (narrow ? 0.82 : 1))
  return { kind: 'book', b, w, h, v: hash(b.id + 'v') % 3 }
}
function filler(r, narrow, maxW) {
  const k = narrow ? 0.82 : 1
  const x = r(), st = x < 0.2 ? 0 : x < 0.5 ? 1 : x < 0.68 ? 2 : x < 0.82 ? 3 : 4, paper = st === 4
  const thick = r() < 0.12
  const w = Math.min(maxW, Math.round((paper ? 14 + r() * 16 : thick ? 44 + r() * 14 : 18 + r() * 30) * k))
  const h = Math.round((paper ? 165 + r() * 45 : 175 + r() * 95) * k)
  const c = paper ? PAPER[Math.floor(r() * PAPER.length)] : FILL[Math.floor(r() * FILL.length)]
  const br = (paper ? 0.58 + r() * 0.18 : 0.62 + r() * 0.26).toFixed(2)
  return { kind: 'fill', st, w, h, c, br }
}
function lying(r, narrow) {
  const n = 2 + Math.floor(r() * 3), k = narrow ? 0.8 : 1
  return { kind: 'lying', items: Array.from({ length: n }, (_, j) => ({ w: Math.round((70 + r() * 26 - j * 6) * k), h: Math.round((13 + r() * 7) * k), c: FILL[Math.floor(r() * FILL.length)] })) }
}

function buildRows(width) {
  const narrow = width < 560
  const inner = width - (narrow ? 20 : 44) - 6
  const rows = [{ els: [], used: 0 }]
  for (const b of trailers) {
    const s = spineOf(b, narrow), row = rows[rows.length - 1]
    if (row.used + s.w > inner && row.els.length) rows.push({ els: [s], used: s.w + 2 })
    else { row.els.push(s); row.used += s.w + 2 }
  }
  while (rows.length < 3) rows.push({ els: [], used: 0 })
  return {
    sh: narrow ? 250 : 300,
    rows: rows.map((row, i) => {
      const r = rng(i * 977 + 13)
      const out = [...row.els]
      let left = inner - row.used
      const lay = i % 3 === 1 && left > 140, lean = !lay && r() < 0.65 && left > 110
      const reserve = lay ? 110 : lean ? 90 : 0
      if (row.els.length && left - reserve > 40) { left -= Math.round(10 + r() * 14); out.push({ kind: 'gap', w: Math.round(4 + r() * 6) }) }
      while (left - reserve > 30) { const f = filler(r, narrow, left - reserve - 2); out.push(f); left -= f.w + 2 }
      if (lay) out.push(lying(r, narrow))
      else if (lean) { const f = filler(r, narrow, 40); f.lean = true; out.push(f) }
      return out
    }),
  }
}

function Player({ book, onClose }) {
  const [tall, setTall] = useState(false)
  const [ar, setAr] = useState(null)
  const [err, setErr] = useState(false)
  const src = videoSrc(book)
  const xRef = useRef()
  useEffect(() => {
    xRef.current?.focus()
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose])
  return createPortal(
    <div className="fk fk-ov" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`fk-dlg ${tall ? 'tallw' : ''}`} role="dialog" aria-modal="true" aria-label={book.title}>
        <button ref={xRef} className="fk-x" onClick={onClose} aria-label="Kapat">×</button>
        <div className={`fk-vid ${tall ? 'tall' : ''}`} style={ar ? { '--ar': ar } : undefined}>
          {src && !err ? (
            <video src={src} controls playsInline autoPlay preload="metadata"
              onLoadedMetadata={(e) => { const v = e.currentTarget; if (v.videoWidth && v.videoHeight) { setAr(`${v.videoWidth}/${v.videoHeight}`); setTall(v.videoHeight > v.videoWidth) } }}
              onError={() => setErr(true)} />
          ) : (
            <p>{err ? 'Fragman dosyası bulunamadı.' : 'Bu kitabın fragmanı henüz yüklenmedi.'}</p>
          )}
        </div>
        <div className="fk-meta"><h2>{book.title}</h2><p>{book.author}</p></div>
      </div>
    </div>,
    document.body,
  )
}

export default function Bookcase() {
  const caseRef = useRef()
  const chainRef = useRef()
  const [lay, setLay] = useState({ sh: 300, rows: [[], [], []] })
  const [lampOn, setLampOn] = useState(true)
  const [flick, setFlick] = useState(false)
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])

  useLayoutEffect(() => {
    const el = caseRef.current
    const ro = new ResizeObserver(() => setLay(buildRows(el.clientWidth)))
    ro.observe(el)
    setLay(buildRows(el.clientWidth))
    return () => ro.disconnect()
  }, [])

  const pull = () => {
    const c = chainRef.current
    c.classList.remove('pull'); void c.offsetWidth; c.classList.add('pull')
    setTimeout(() => {
      try {
        const actx = new (window.AudioContext || window.webkitAudioContext)()
        const len = Math.floor(actx.sampleRate * 0.035), buf = actx.createBuffer(1, len, actx.sampleRate), d = buf.getChannelData(0)
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 6)
        const s = actx.createBufferSource(), f = actx.createBiquadFilter(), g = actx.createGain()
        f.type = 'bandpass'; f.frequency.value = 2400; g.gain.value = 0.5
        s.buffer = buf; s.connect(f).connect(g).connect(actx.destination); s.start()
      } catch { /* ses çalınamazsa sorun değil */ }
      setLampOn((on) => { if (!on) { setFlick(false); requestAnimationFrame(() => setFlick(true)) } return !on })
    }, 130)
  }

  const ready = trailers.filter((b) => b.video).length

  return (
    <section className={`fk ${lampOn ? '' : 'off'} ${flick ? 'flick' : ''}`} aria-labelledby="fk-title" onAnimationEnd={(e) => e.animationName === 'fkflick' && setFlick(false)}>
      <div className="fk-in">
        <h2 id="fk-title" className="font-serif text-4xl sm:text-5xl font-semibold leading-[1.05] text-center">Fragman Kitaplığı</h2>
        <p className="text-center text-[#c9ad92] mt-2">Bir kitabın sırtına tıkla, fragmanı oynasın. Lambayı zincirinden çekebilirsin.</p>
        <div className="fk-scene">
          <div className="fk-wl" />
          <div className="fk-lampw">
            <svg className="fk-lamp" viewBox="0 0 160 140" aria-hidden="true">
              <defs>
                <linearGradient id="fkshG" x1="0" x2="1"><stop offset="0" stopColor="#2a190a" /><stop offset=".16" stopColor="#7c5021" /><stop offset=".3" stopColor="#d9ad62" /><stop offset=".38" stopColor="#f2d496" /><stop offset=".5" stopColor="#b98238" /><stop offset=".78" stopColor="#6a4219" /><stop offset="1" stopColor="#26170a" /></linearGradient>
                <linearGradient id="fksoG" x1="0" x2="1"><stop offset="0" stopColor="#3b2610" /><stop offset=".4" stopColor="#caa060" /><stop offset=".6" stopColor="#9a6d2e" /><stop offset="1" stopColor="#2e1d0c" /></linearGradient>
                <radialGradient id="fkinOn" cx=".5" cy=".2" r=".8"><stop offset="0" stopColor="#fff4d6" /><stop offset=".45" stopColor="#ffd08a" /><stop offset="1" stopColor="#c47f35" /></radialGradient>
                <radialGradient id="fkhalo" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#fff2cf" stopOpacity=".9" /><stop offset=".35" stopColor="#ffcf8a" stopOpacity=".35" /><stop offset="1" stopColor="#ffb35c" stopOpacity="0" /></radialGradient>
              </defs>
              <line x1="80" y1="-700" x2="80" y2="30" stroke="#0d0905" strokeWidth="1.6" />
              <rect x="73" y="24" width="14" height="20" rx="3" fill="url(#fksoG)" />
              <rect x="70" y="40" width="20" height="5" rx="2" fill="url(#fksoG)" />
              <path d="M80 44C59 44 46 57 40 76C35 92 28 103 15 110H145C132 103 125 92 120 76C114 57 101 44 80 44Z" fill="url(#fkshG)" />
              <path d="M58 54C50 63 46 74 43 86" stroke="#fff3d2" strokeOpacity=".35" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              <ellipse cx="80" cy="110" rx="65" ry="8.5" fill="#2a1a0c" />
              <ellipse className="on" cx="80" cy="110" rx="64" ry="7.5" fill="url(#fkinOn)" />
              <ellipse cx="80" cy="110" rx="65" ry="8.5" fill="none" stroke="#e2b46a" strokeWidth="1.4" />
              <ellipse className="on" cx="80" cy="113" rx="78" ry="30" fill="url(#fkhalo)" />
            </svg>
            <button ref={chainRef} className="fk-chain" type="button" onClick={pull} aria-pressed={lampOn} aria-label={lampOn ? 'Lambayı kapat' : 'Lambayı aç'} title="Çek: lambayı aç / kapat">
              <svg viewBox="0 0 28 84" aria-hidden="true">
                <defs><radialGradient id="fkbd" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#ffe7b0" /><stop offset=".5" stopColor="#c8963f" /><stop offset="1" stopColor="#5a3a14" /></radialGradient></defs>
                <line className="cl" x1="14" y1="0" x2="14" y2="64" stroke="#b9904c" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="0.1 4.4" />
                <g className="cb"><path d="M14 63c3.5 0 5 4 5 7.5S16.8 80 14 80s-5-6-5-9.5S10.5 63 14 63Z" fill="url(#fkbd)" /><circle cx="14" cy="64" r="1.6" fill="#7a5420" /></g>
              </svg>
            </button>
          </div>
          <div className="fk-crown" />
          <div className="fk-body">
            <div className="fk-side" />
            <div className="fk-case" ref={caseRef} aria-label="Kitap rafları">
              {lay.rows.map((row, i) => (
                <div key={i} className="fk-shelf" style={{ '--sh': lay.sh + 'px' }}>
                  {row.map((e, j) => {
                    if (e.kind === 'book') {
                      const has = !!e.b.video
                      return (
                        <button key={e.b.id} className={`fk-bk v${e.v} ${has ? '' : 'nov'}`} onClick={() => setOpen(e.b)}
                          style={{ '--w': e.w + 'px', '--h': e.h + 'px', '--c': e.b.color || COLORS[hash(e.b.id) % COLORS.length] }}
                          aria-label={`${e.b.title}, ${e.b.author}${has ? '' : ' (video yok)'}`} title={e.b.title}>
                          <span className="t">{e.b.title}</span><span className="a">{e.b.author}</span><span className="pl" />
                        </button>
                      )
                    }
                    if (e.kind === 'gap') return <div key={j} style={{ flex: 'none', width: e.w }} />
                    if (e.kind === 'lying') return <div key={j} className="fk-ly" aria-hidden="true">{e.items.map((it, k) => <i key={k} style={{ width: it.w, height: it.h, '--c': it.c }} />)}</div>
                    return <div key={j} aria-hidden="true" className={`fk-fb s${e.st} ${e.lean ? 'lean' : ''}`}
                      style={{ '--w': e.w + 'px', '--h': e.h + 'px', '--c': e.c, '--br': e.br, marginLeft: e.lean ? Math.round(e.h * 0.15) : undefined }} />
                  })}
                </div>
              ))}
            </div>
            <div className="fk-side" />
          </div>
          <div className="fk-plinth" />
          <div className="fk-beam" />
          <div className="fk-glow" />
        </div>
      </div>
      <div className="fk-floor">
        <div>
          <div className="fk-leg"><span><i />Fragman hazır</span><span><i className="o" />Video henüz yüklenmedi</span></div>
          <p role="status">{trailers.length} kitap, {ready} fragman hazır.</p>
        </div>
      </div>
      <div className="fk-dim" aria-hidden="true" />
      {open && <Player book={open} onClose={close} />}
    </section>
  )
}
