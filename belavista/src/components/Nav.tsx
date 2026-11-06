'use client'

import { useEffect, useState } from 'react'

const links = [
  { href: '#proposta', label: 'Proposta' },
  { href: '#areas', label: 'Áreas' },
  { href: '#orcamento', label: 'Orçamento' },
  { href: '#plantas', label: 'Plantas' },
  { href: '#fotos', label: 'Fotos' },
]

export default function Nav() {
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? 'bg-ink-950/90 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#topo" className="font-display text-lg tracking-[0.18em] text-ink-50">
          BELAVISTA
        </a>
        <nav className="hidden gap-8 text-sm text-ink-300 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-ink-50 transition-colors">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#proposta"
          className="rounded-full border border-sage-400/40 bg-sage-600/20 px-4 py-1.5 text-xs uppercase tracking-wider text-sage-300 hover:bg-sage-600/35 transition-colors"
        >
          Ver reforma
        </a>
      </div>
    </header>
  )
}
