import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import PrimaryNav from './PrimaryNav.jsx'

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false)
  const menuButton = useRef(null)

  function closeMenu() {
    if (!isOpen) return
    setIsOpen(false)
    menuButton.current.focus()
  }

  useEffect(() => {
    if (!isOpen) return
    // CSS hides the toggle when the links fit again, including after text resizing.
    const observer = new ResizeObserver(([entry]) => {
      if (!entry.contentRect.width) setIsOpen(false)
    })
    observer.observe(menuButton.current)
    return () => observer.disconnect()
  }, [isOpen])

  return (
    <header
      className={`relative z-1 -mb-[calc(3.25rem+1px)] px-gutter nav:absolute nav:inset-x-0 nav:mb-0 ${isOpen ? 'bg-surface-base' : ''}`}
      onKeyDown={event => {
        if (event.key === 'Escape') closeMenu()
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false)
      }}
    >
      <div className="flex flex-wrap items-center justify-between border-b border-rule py-1 expanded:flex-nowrap expanded:gap-[7vw] expanded:py-4">
        <Link
          to="/"
          aria-label="FORGE Fitness"
          onClick={closeMenu}
          className="inline-flex min-h-touch items-center pr-[1.3em] font-display text-wordmark font-black italic tracking-[0.01em] expanded:pr-[1.5em]"
        >
          <span className="origin-left scale-x-[1.5] max-nav:text-[max(2.0625rem,var(--text-wordmark))] expanded:scale-x-[1.6]">FORGE</span>
        </Link>
        <button
          ref={menuButton}
          type="button"
          aria-expanded={isOpen}
          aria-controls="primary-nav"
          onClick={() => isOpen ? closeMenu() : setIsOpen(true)}
          className="menu-toggle nav-link flex min-h-touch cursor-pointer items-center gap-3 text-nav font-semibold underline-offset-4 expanded:hidden"
        >
          {isOpen ? 'Close' : 'Menu'}
          <span aria-hidden="true" className="grid w-5 gap-1.5">
            <span className={isOpen ? 'h-0.5 translate-y-1 rotate-45 bg-current' : 'h-0.5 bg-current'} />
            <span className={isOpen ? 'h-0.5 -translate-y-1 -rotate-45 bg-current' : 'h-0.5 bg-current'} />
          </span>
        </button>
        <PrimaryNav isOpen={isOpen} onSelect={closeMenu} />
      </div>
    </header>
  )
}
