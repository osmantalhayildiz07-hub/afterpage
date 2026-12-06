import React, { useEffect, useRef } from 'react'

// Soyut hero animasyonu: soldan süzülen kitap sayfaları, ortadaki ışık huzmesinden
// geçerken film karelerine (sinematik sahnelere) dönüşür.
const SCENE_COLORS = [
  ['#3d0c16', '#b3263a'], ['#2c2050', '#b394f0'], ['#0b3047', '#3aa3cf'],
  ['#18302a', '#7fbfa4'], ['#3a1d12', '#d0683f'], ['#28301f', '#b8975a'],
]

export default function HeroCanvas() {
  const ref = useRef()
  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0, H = 0, dpr = 1, raf, items = []

    const make = (initial) => {
      const z = 0.35 + Math.random() * 0.75
      return {
        x: initial ? Math.random() * W : -160 - Math.random() * 200,
        y: H * (0.1 + Math.random() * 0.85),
        z, w: 70 * z + 30, rot: (Math.random() - 0.5) * 0.5, vr: (Math.random() - 0.5) * 0.002,
        vx: (0.18 + Math.random() * 0.3) * z, vy: (Math.random() - 0.5) * 0.08,
        c: SCENE_COLORS[Math.floor(Math.random() * SCENE_COLORS.length)], lines: 4 + Math.floor(Math.random() * 4),
      }
    }
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = cv.clientWidth; H = cv.clientHeight
      cv.width = W * dpr; cv.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(34, Math.max(14, W / 45)))
      items = Array.from({ length: n }, () => make(true))
    }
    const ro = new ResizeObserver(resize)
    ro.observe(cv)
    resize()

    const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }

    const draw = (time) => {
      ctx.clearRect(0, 0, W, H)
      // Projektör huzmesi
      const cx = W * 0.55
      const g = ctx.createRadialGradient(cx, H * 0.45, 0, cx, H * 0.45, Math.max(W, H) * 0.55)
      g.addColorStop(0, 'rgba(240,178,74,0.16)'); g.addColorStop(1, 'rgba(240,178,74,0)')
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
      ctx.save(); ctx.globalCompositeOperation = 'lighter'
      for (let i = 0; i < 3; i++) {
        const sway = Math.sin(time / 4000 + i * 2) * 60
        const beam = ctx.createLinearGradient(cx + sway - 120, 0, cx + sway + 120, 0)
        beam.addColorStop(0, 'rgba(239,228,204,0)'); beam.addColorStop(0.5, 'rgba(239,228,204,0.035)'); beam.addColorStop(1, 'rgba(239,228,204,0)')
        ctx.fillStyle = beam
        ctx.beginPath(); ctx.moveTo(cx + sway - 30, -10); ctx.lineTo(cx + sway + 30, -10); ctx.lineTo(cx + sway + 220, H); ctx.lineTo(cx + sway - 220, H); ctx.fill()
      }
      ctx.restore()

      items.sort((a, b) => a.z - b.z)
      for (const it of items) {
        if (!reduce) { it.x += it.vx; it.y += it.vy; it.rot += it.vr }
        if (it.x > W + 180) Object.assign(it, make(false))
        const p = smooth(W * 0.38, W * 0.72, it.x)
        const w = it.w, h = w * (1.35 - 0.6 * p)
        ctx.save()
        ctx.translate(it.x, it.y); ctx.rotate(it.rot * (1 - p))
        ctx.globalAlpha = 0.22 + 0.5 * it.z * (0.6 + 0.4 * p)
        // Sayfa → kare
        const grd = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2)
        const paperA = 1 - p
        grd.addColorStop(0, `rgba(239,228,204,${0.55 * paperA})`)
        grd.addColorStop(1, `rgba(207,194,166,${0.45 * paperA})`)
        ctx.fillStyle = it.c[0]; ctx.globalAlpha *= 1
        if (p > 0) {
          const sg = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2)
          sg.addColorStop(0, it.c[0]); sg.addColorStop(1, it.c[1])
          ctx.save(); ctx.globalAlpha *= p; ctx.fillStyle = sg; ctx.fillRect(-w / 2, -h / 2, w, h)
          // ufuk + ay
          ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.moveTo(-w / 2, h / 2)
          ctx.lineTo(-w / 2, h * 0.15); ctx.lineTo(-w * 0.1, h * 0.05); ctx.lineTo(w * 0.2, h * 0.2); ctx.lineTo(w / 2, h * 0.1); ctx.lineTo(w / 2, h / 2); ctx.fill()
          ctx.fillStyle = 'rgba(255,240,210,.55)'; ctx.beginPath(); ctx.arc(w * 0.2, -h * 0.18, w * 0.08, 0, 7); ctx.fill()
          // film delikleri
          ctx.fillStyle = 'rgba(5,7,13,.85)'
          ctx.fillRect(-w / 2 - 8, -h / 2 - 2, 8, h + 4); ctx.fillRect(w / 2, -h / 2 - 2, 8, h + 4)
          ctx.fillStyle = 'rgba(239,228,204,.5)'
          for (let k = -h / 2 + 4; k < h / 2 - 4; k += 9) { ctx.fillRect(-w / 2 - 6, k, 4, 4); ctx.fillRect(w / 2 + 2, k, 4, 4) }
          ctx.restore()
        }
        if (paperA > 0) {
          ctx.fillStyle = grd; ctx.fillRect(-w / 2, -h / 2, w, h)
          ctx.fillStyle = `rgba(40,30,20,${0.35 * paperA})`
          for (let l = 0; l < it.lines; l++) {
            const lw = (l === it.lines - 1 ? 0.5 : 0.78) * w
            ctx.fillRect(-w * 0.39, -h * 0.36 + l * (h * 0.72 / it.lines), lw, Math.max(1, w * 0.025))
          }
        }
        ctx.restore()
      }
      if (!reduce) raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [])
  return <canvas ref={ref} className="absolute inset-0 w-full h-full" aria-hidden="true" />
}
