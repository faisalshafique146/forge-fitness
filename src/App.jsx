import { useLayoutEffect, useRef } from 'react'
import { BrowserRouter, Route, Routes, useLocation, useNavigationType } from 'react-router'
import SiteHeader from './components/navigation/SiteHeader.jsx'
import SiteFooter from './components/navigation/SiteFooter.jsx'
import { DemoProvider } from './components/Demo.jsx'
import Home from './pages/Home.jsx'
import { Clubs, Coaching, Memberships, Missing } from './pages/Public.jsx'
import { Timetable, ClassDetails } from './pages/Timetable.jsx'
import Trial from './pages/Trial.jsx'
import Member from './pages/Member.jsx'
import './styles/site.css'

function Website() {
  const location = useLocation()
  const action = useNavigationType()
  const previous = useRef(null)
  const positions = useRef(new Map())
  const home = location.pathname === '/'

  useLayoutEffect(() => {
    const old = previous.current
    previous.current = location
    const main = document.getElementById('main')
    const heading = main.querySelector('h1')
    document.title = home ? 'FORGE Fitness' : (heading?.textContent || 'FORGE') + ' – FORGE Fitness'
    if (location.hash && document.getElementById(location.hash.slice(1))) return
    const saved = positions.current.get(location.key)
    if (action === 'POP' && saved) {
      const target = [...document.links].filter((a) => a.href === saved.href)[saved.index]
      const focus = target?.getClientRects().length
        ? target
        : saved.menu
          ? document.querySelector('header button')
          : main
      focus.focus({ preventScroll: true })
      window.scrollTo(0, saved.y)
    } else if (
      old?.pathname !== location.pathname ||
      location.pathname === '/trial' ||
      location.pathname === '/member/bookings' ||
      (location.pathname === '/clubs' &&
        old?.search.includes('compare') !== location.search.includes('compare'))
    ) {
      window.scrollTo(0, 0)
      if (old) {
        const target = home ? main : heading || main
        target.focus({ preventScroll: true })
        if (target !== main && target.getBoundingClientRect().bottom > window.innerHeight)
          target.scrollIntoView({ block: 'start' })
      }
    }
  }, [location, action, home])

  function remember(event) {
    const a = event.target.closest('a')
    if (!a) return
    positions.current.set(location.key, {
      href: a.href,
      index: [...document.links].filter((link) => link.href === a.href).indexOf(a),
      y: window.scrollY,
      menu: !!a.closest('header nav'),
    })
  }

  useLayoutEffect(() => {
    const orientation = matchMedia('(orientation: portrait)')
    const reveal = () => {
      const el = document.activeElement
      if (el.matches('a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible'))
        el.scrollIntoView({ block: 'nearest', behavior: 'instant' })
    }
    orientation.addEventListener('change', reveal)
    return () => orientation.removeEventListener('change', reveal)
  }, [])

  return (
    <div
      id="top"
      className={'@container relative isolate ' + (home ? '' : 'interior')}
      onClickCapture={remember}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:m-2 focus:bg-surface-base focus:p-3"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/clubs" element={<Clubs />} />
          <Route path="/coaches" element={<Coaching />} />
          <Route path="/memberships" element={<Memberships />} />
          <Route path="/timetable" element={<Timetable />} />
          <Route path="/classes/:id" element={<ClassDetails />} />
          <Route path="/trial" element={<Trial />} />
          {['', 'today', 'bookings', 'profile'].map((tab) => (
            <Route key={tab} path={'/member/' + tab} element={<Member tab={tab} />} />
          ))}
          <Route path="*" element={<Missing />} />
        </Routes>
      </main>
      <SiteFooter />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <DemoProvider>
        <Website />
      </DemoProvider>
    </BrowserRouter>
  )
}
