'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import Image from 'next/image'

// ─── Liens de navigation ──────────────────────────────────────────────────
const navLinks = [
  { label: 'Accueil',     href: '/' },
  { label: 'Programme',   href: '/programme' },
  { label: 'Cohortes',    href: '/cohortes' },
  { label: 'Webinaires',  href: '/webinaires' },
  { label: 'Ressources',  href: '/ressources' },
  { label: 'Équipe',      href: '/equipe' },
  { label: 'Contact',     href: '/contact' },
]

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false)
  const [menuOpen,   setMenuOpen]   = useState(false)

  // Détecter le scroll pour changer le style de la navbar
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? 'bg-odas-blue/95 backdrop-blur-md shadow-lg shadow-odas-blue/20'
          : 'bg-transparent'
      }`}
    >
      <div className="section-container">
        <div className="flex items-center justify-between h-16 md:h-18">

          {/* ── LOGO ── */}
          <Link href="/" className="flex items-center group">
            <Image
              src="/logo-odas.png"
              alt="Logo ODAS"
              width={120}
              height={51}
              className="h-10 w-auto object-contain brightness-0 invert group-hover:opacity-90 transition-opacity"
              priority
            />
          </Link>

          {/* ── LIENS DESKTOP ── */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-white/90 hover:text-white font-heading font-semibold
                           text-sm transition-colors duration-200 group"
              >
                {link.label}
                {/* Ligne animée sous le lien */}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-odas-yellow
                                 rounded-full transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* ── BOUTONS CTA DESKTOP ── */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/plateforme"
              className="btn-outline-white text-xs px-5 py-2"
            >
              Se connecter
            </Link>
            <Link
              href="/candidature"
              className="btn-yellow text-xs px-5 py-2"
            >
              Candidater →
            </Link>
          </div>

          {/* ── BOUTON MENU MOBILE ── */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* ── MENU MOBILE ── */}
        {menuOpen && (
          <div className="md:hidden bg-odas-dark/98 backdrop-blur-md rounded-2xl mt-2 p-4
                          border border-white/10 shadow-xl">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-white/90 hover:text-white hover:bg-white/10
                             font-heading font-semibold text-sm px-4 py-3
                             rounded-xl transition-all duration-200"
                >
                  {link.label}
                </Link>
              ))}

              {/* Séparateur */}
              <div className="border-t border-white/10 my-2" />

              <Link href="/plateforme" onClick={() => setMenuOpen(false)}
                className="btn-outline-white text-sm text-center">
                Se connecter
              </Link>
              <Link href="/candidature" onClick={() => setMenuOpen(false)}
                className="btn-yellow text-sm text-center mt-2">
                Candidater →
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
