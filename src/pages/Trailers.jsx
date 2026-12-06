import React from 'react'
import { BookOpen, Images, Clapperboard, QrCode, Share2, Feather, Film, ExternalLink, ArrowRight } from 'lucide-react'
import { Reveal } from '../components/ui.jsx'
import { useApp } from '../App.jsx'

// CinePage'in fragmanlarının durduğu Fragman Kitaplığı (claude.ai artifact'ı)
export const LIBRARY_URL = 'https://claude.ai/artifact/QL16tp5JbXGfxGYTxgK6ZD?sk=_AVAV2nL1KYNs5nxKttsfQ'

function LibraryButton({ className = '', light }) {
  return (
    <a href={LIBRARY_URL} target="_blank" rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 h-12 px-6 rounded-full font-semibold transition-all hover:-translate-y-0.5 ${light ? 'bg-ink-900 text-paper' : 'bg-amber text-ink-900 hover:bg-amber-glow shadow-lg shadow-amber/25'} ${className}`}>
      Fragman Kitaplığı'nı aç <ExternalLink className="w-4 h-4" />
    </a>
  )
}

// Dikey 9:16 kare: kapalı kitap açılır, sayfalardan kâğıt bir dünya yükselir
function PhoneDemo() {
  return (
    <div className="relative mx-auto w-[min(300px,78vw)] aspect-[9/16] rounded-[2rem] border-[6px] border-[#1b1410] bg-[#120b07] overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,.8),0_0_0_1px_rgba(240,178,74,.25)]">
      <style>{`
        .tv-room{background:radial-gradient(ellipse at 30% 20%,#5a3a1e,#1a0f08 70%)}
        .tv-book{position:absolute;left:50%;bottom:18%;width:56%;aspect-ratio:3/4;transform:translateX(-50%);perspective:600px}
        .tv-cover{position:absolute;inset:0;transform-origin:left center;border-radius:2px 6px 6px 2px;background:linear-gradient(150deg,#2c4a6e,#13243a);box-shadow:0 10px 20px rgba(0,0,0,.6);animation:tvOpen 9s ease-in-out infinite;display:flex;align-items:center;justify-content:center;backface-visibility:hidden}
        .tv-pages{position:absolute;inset:3% 3% 3% 0;background:linear-gradient(90deg,#e9dcc0,#f6edd8 50%,#e2d3b2);border-radius:1px 4px 4px 1px}
        .tv-pages i{position:absolute;left:12%;right:12%;height:2px;background:rgba(60,40,20,.25)}
        .tv-pop{position:absolute;left:50%;bottom:94%;width:120%;height:110%;transform:translateX(-50%) scaleY(0);transform-origin:bottom;animation:tvPop 9s ease-in-out infinite}
        .tv-moon{position:absolute;right:16%;top:6%;width:22%;aspect-ratio:1;border-radius:50%;background:#f6edd8;box-shadow:0 0 30px rgba(246,237,216,.6)}
        .tv-sky{position:absolute;inset:0;animation:tvNight 9s ease-in-out infinite;opacity:0;background:linear-gradient(#0d1b33,#1c2f52 70%,transparent)}
        .tv-gull{position:absolute;width:14px;height:6px;border-top:2px solid #f6edd8;border-radius:50% 50% 0 0;animation:tvGull 9s linear infinite}
        @keyframes tvOpen{0%,12%{transform:rotateY(0)}26%,78%{transform:rotateY(-165deg)}92%,100%{transform:rotateY(0)}}
        @keyframes tvPop{0%,24%{transform:translateX(-50%) scaleY(0);opacity:0}38%,74%{transform:translateX(-50%) scaleY(1);opacity:1}86%,100%{transform:translateX(-50%) scaleY(0);opacity:0}}
        @keyframes tvNight{0%,45%{opacity:0}58%,76%{opacity:1}88%,100%{opacity:0}}
        @keyframes tvGull{0%,30%{transform:translate(0,0);opacity:0}40%{opacity:1}75%{transform:translate(60px,-50px);opacity:1}80%,100%{opacity:0}}
      `}</style>
      <div className="absolute inset-0 tv-room" />
      <div className="tv-sky" />
      <div className="absolute inset-x-0 bottom-0 h-[26%] bg-gradient-to-b from-[#4a2d18] to-[#24150b]" />
      <div className="tv-book">
        <div className="tv-pages">{[18, 30, 42, 54, 66, 78].map((t) => <i key={t} style={{ top: t + '%' }} />)}</div>
        <div className="tv-pop">
          <div className="tv-moon" />
          <svg viewBox="0 0 200 120" className="absolute inset-x-0 bottom-0 w-full" aria-hidden="true">
            <path d="M0 120V84l18-6 10-22 8 22 22-4 6-30 6 30 24 2 10-16 10 16 20-6 14-28 14 28 18 8V120z" fill="#efe4cc" />
            <path d="M0 120V98q25-10 50 0t50 0 50 0 50 0V120z" fill="#d8c8a6" />
            <rect x="120" y="70" width="5" height="5" fill="#f0b24a" /><rect x="64" y="66" width="4" height="4" fill="#f0b24a" />
          </svg>
          <span className="tv-gull" style={{ left: '20%', top: '30%' }} />
          <span className="tv-gull" style={{ left: '34%', top: '22%', animationDelay: '.4s' }} />
        </div>
        <div className="tv-cover"><span className="font-serif text-[#f3ead6] text-lg leading-tight text-center px-2">Kitabın<br />kapağı</span></div>
      </div>
      <div className="film-grain" />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,.6))' }} />
      <span className="absolute top-4 left-4 text-[10px] px-2 py-1 rounded-full bg-black/50 text-white/80">9:16 · 24 sn</span>
    </div>
  )
}

const flow = [
  [BookOpen, 'Kapak', 'Kitabın gerçek kapağı başlangıç noktasıdır; yazısı ve tasarımı harfi harfine korunur.'],
  [Images, 'Anahtar kareler', 'Kapalı kitap, açık kitabın üstünde yükselen sahne ve ikinci sahne önce görsel olarak hazırlanır ve onaylanır.'],
  [Clapperboard, 'Film ve ses', 'Kareler arasındaki hareket, müzik ve dış ses eklenir; sonuç dikey, kısa ve paylaşıma hazır bir fragmandır.'],
]

export default function Trailers() {
  const { navigate } = useApp()
  return (
    <>
      <section className="relative -mt-16 pt-16 overflow-hidden bg-[radial-gradient(ellipse_at_70%_30%,#3a2412,#0a0e1a_65%)]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-16 sm:py-24 grid gap-12 lg:grid-cols-[1.1fr_1fr] items-center">
          <div className="page-fade">
            <p className="font-serif italic text-amber-glow text-xl mb-4">Tanıtım videoları</p>
            <h1 className="font-serif font-semibold text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.98]" style={{ textWrap: 'balance' }}>
              Kapaktan sahneye: kitaplar için sinematik fragmanlar.
            </h1>
            <p className="mt-6 text-lg text-paper-dim max-w-xl leading-relaxed">
              CinePage, bir kitabın kapağından yola çıkıp sayfaları açılan ve içindeki dünyayı canlandıran kısa, dikey tanıtım videoları üretir. Videolar kitabın arka kapağındaki bir QR kodla ya da sosyal medyada paylaşılmak için tasarlandı.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LibraryButton />
              <a href="#nasil" onClick={(e) => { e.preventDefault(); document.getElementById('nasil')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="h-12 px-6 rounded-full border border-paper/30 hover:border-paper/70 inline-flex items-center gap-2 transition-all hover:-translate-y-0.5">
                Nasıl üretiliyor?
              </a>
            </div>
            <p className="mt-4 text-xs text-paper-faint">Fragman Kitaplığı yeni sekmede açılır. Rafta bir kitaba tıklayınca fragmanı oynar.</p>
          </div>
          <Reveal><PhoneDemo /></Reveal>
        </div>
      </section>

      <section id="nasil" className="scroll-mt-20 max-w-[1240px] mx-auto px-4 sm:px-6 py-24">
        <Reveal className="max-w-2xl mb-12">
          <p className="text-amber-glow font-serif italic text-lg mb-2">Üç adım</p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-[1.05]">Kapak bozulmaz, kamera kaymaz.</h2>
          <p className="mt-4 text-paper-dim text-lg">Videonun ilk ve son karesi bizim onayladığımız karelerdir. Böylece kitap her fragmanda tanınır kalır.</p>
        </Reveal>
        <ol className="grid gap-5 md:grid-cols-3">
          {flow.map(([I, t, d], i) => (
            <Reveal as="li" key={t} delay={i * 120} className="rounded-2xl border border-white/8 bg-white/[0.03] p-6">
              <span className="w-12 h-12 rounded-xl bg-amber/15 border border-amber/30 flex items-center justify-center"><I className="w-6 h-6 text-amber-glow" /></span>
              <h3 className="font-serif text-2xl font-semibold mt-4">{t}</h3>
              <p className="text-paper-dim mt-2 leading-relaxed">{d}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="bg-ink-950/60 paper-grain">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-24 grid gap-6 lg:grid-cols-2">
          <Reveal className="rounded-3xl p-8 bg-gradient-to-br from-[#2a1a0e] to-[#120b07] border border-amber/20">
            <Feather className="w-7 h-7 text-amber-glow" />
            <h3 className="font-serif text-3xl font-semibold mt-4">Kare + video</h3>
            <p className="text-paper-faint text-sm mt-1">Şiir ve sakin anlatım için</p>
            <p className="text-paper-dim mt-4 leading-relaxed">Kitap masada açılır, sayfalarından elde kesilmiş kâğıt bir pop-up dünya yükselir. Tek bir anlatıcı, müziğin altında dizeleri okur. Sonunda dünya sayfalara geri çekilir ve kitap kapanır.</p>
            <div className="mt-6 rounded-2xl bg-black/30 p-5">
              <p className="text-xs text-paper-faint">Örnek</p>
              <p className="font-serif text-xl mt-1">Orhan Veli — İstanbul'u Dinliyorum</p>
              <p className="text-sm text-paper-dim mt-1">24 sn · kâğıttan bir çarşı, gece Boğaz'ı, yalı ve beyaz bir ay. Şiir 2021'den beri kamu malı.</p>
            </div>
          </Reveal>
          <Reveal delay={120} className="rounded-3xl p-8 bg-gradient-to-br from-[#14203a] to-[#0a0e1a] border border-sky-300/15">
            <Film className="w-7 h-7 text-sky-300" />
            <h3 className="font-serif text-3xl font-semibold mt-4">Fragman</h3>
            <p className="text-paper-faint text-sm mt-1">Romanlar için</p>
            <p className="text-paper-dim mt-4 leading-relaxed">Gerçek kapak karanlık bir zeminin ortasına yerleşir ve videonun ilk ve son karesi olur. Arada kitap açılır, kamera sayfaların içine dalar ve hikâye tam ekran oynar. 8 ile 24 saniye arası.</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {[[QrCode, 'Arka kapakta QR kod'], [Share2, 'Reels, TikTok, Shorts']].map(([I, l]) => (
                <span key={l} className="rounded-2xl bg-black/30 p-4 flex items-center gap-3 text-sm"><I className="w-5 h-5 text-sky-300 shrink-0" />{l}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[linear-gradient(135deg,#efe4cc,#e2d3b2)] text-ink-900">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-20 flex flex-col lg:flex-row gap-8 lg:items-center justify-between">
          <div className="max-w-2xl">
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-[1.05]">Fragmanları rafında izle.</h2>
            <p className="mt-3 text-ink-700 text-lg">Fragman Kitaplığı'nda her kitap bir rafta duruyor. Sırtına tıkla, fragmanı oynasın. Sonra kitabın dünyasına Afterpage'de devam et.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <LibraryButton light />
            <button onClick={() => navigate({ page: 'kitaplar' })} className="h-12 px-6 rounded-full border border-ink-900/30 hover:border-ink-900 inline-flex items-center gap-2">Kitap dünyaları <ArrowRight className="w-4 h-4" /></button>
          </div>
        </div>
      </section>
    </>
  )
}
