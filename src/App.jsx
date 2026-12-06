import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Shelf from './pages/Shelf.jsx'
import BookWorld from './pages/BookWorld.jsx'
import Explore from './pages/Explore.jsx'
import Trailers from './pages/Trailers.jsx'
import { getBook } from './data/mock.js'

export const AppCtx = createContext(null)
export const useApp = () => useContext(AppCtx)

const TABS = ['dunya', 'tartismalar', 'videolar', 'uret']

// Bağlantılar yalnızca düz #ad biçiminde: #kitaplar, #kesfet, #tanitim-videolari, #kitap-dracula, #kitap-dracula--uret
function parseHash() {
  const h = decodeURIComponent(window.location.hash.replace(/^#/, ''))
  if (h === 'kitaplar') return { page: 'kitaplar' }
  if (h === 'kesfet') return { page: 'kesfet' }
  if (h === 'tanitim-videolari') return { page: 'tanitim-videolari' }
  if (h.startsWith('kitap-')) {
    const [id, tab] = h.slice(6).split('--')
    if (getBook(id)) return { page: 'kitap', id, tab: TABS.includes(tab) ? tab : 'dunya' }
  }
  return { page: 'home' }
}
function toHash(r) {
  if (['kitaplar', 'kesfet', 'tanitim-videolari'].includes(r.page)) return '#' + r.page
  if (r.page === 'kitap') return '#kitap-' + r.id + (r.tab && r.tab !== 'dunya' ? '--' + r.tab : '')
  return '#'
}

export default function App() {
  const [route, setRoute] = useState(parseHash)
  const [extra, setExtra] = useState({}) // hash'e yazılmayan geçici veriler (ör. hazır senaryo metni)
  const [toast, setToast] = useState(null)
  const toastTimer = useRef()

  useEffect(() => {
    const onHash = () => setRoute(parseHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const navigate = useCallback((r, ext = {}) => {
    const sameBook = route.page === 'kitap' && r.page === 'kitap' && r.id === route.id
    setExtra(ext)
    setRoute(r)
    const hash = toHash(r)
    try {
      if (hash === '#') history.pushState(null, '', window.location.pathname + window.location.search)
      else if (window.location.hash !== hash) history.pushState(null, '', hash)
    } catch { /* sandbox'ta geçmiş yazılamazsa sessizce devam et */ }
    if (ext.section) return
    if (!sameBook) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [route])

  const showToast = useCallback((msg) => {
    clearTimeout(toastTimer.current)
    setToast({ msg, k: Date.now() })
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }, [])

  const pageKey = route.page + (route.id || '')
  let page
  if (route.page === 'kitaplar') page = <Shelf />
  else if (route.page === 'kesfet') page = <Explore />
  else if (route.page === 'tanitim-videolari') page = <Trailers />
  else if (route.page === 'kitap') page = <BookWorld id={route.id} tab={route.tab} extra={extra} />
  else page = <Home extra={extra} />

  return (
    <AppCtx.Provider value={{ route, navigate, showToast }}>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main key={pageKey} className="page-fade flex-1">{page}</main>
        {route.page !== 'kesfet' && <Footer />}
        {route.page === 'kesfet' && (
          <p className="text-center text-xs text-paper-faint/70 py-3 italic font-serif">Bu bir prototiptir. Gösterilen içerikler temsilidir.</p>
        )}
      </div>
      {toast && (
        <div key={toast.k} role="status" className="toast-in fixed bottom-6 left-1/2 z-[100] px-5 py-3 rounded-full bg-paper text-ink-900 text-sm font-medium shadow-2xl shadow-black/50 flex items-center gap-2 max-w-[90vw]">
          <span className="w-2 h-2 rounded-full bg-amber shrink-0" />{toast.msg}
        </div>
      )}
    </AppCtx.Provider>
  )
}
