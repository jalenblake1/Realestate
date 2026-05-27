'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Home } from 'lucide-react'

const navLinks = [
  { href: '/',         label: 'Home' },
  { href: '/listings', label: 'Listings' },
  { href: '/about',    label: 'About' },
  { href: '/contact',  label: 'Contact' },
]

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false)
  const [mobileOpen,  setMobileOpen]  = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMobileOpen(false), [pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy/95 backdrop-blur-md shadow-lg shadow-navy/20 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gold rounded-lg flex items-center justify-center transition-transform group-hover:scale-105">
              <Home className="w-5 h-5 text-navy" />
            </div>
            <span className="font-playfair text-xl font-bold text-white">
              Jay&apos;s <span className="text-gold">Estate</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`text-sm font-medium transition-colors duration-200 relative after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:bg-gold after:transition-all after:duration-200 ${
                  pathname === href
                    ? 'text-gold after:w-full'
                    : 'text-white/80 hover:text-white after:w-0 hover:after:w-full'
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/listings"
              className="text-sm font-semibold border border-gold/60 text-gold px-4 py-2 rounded-lg hover:bg-gold hover:text-navy transition-all duration-200"
            >
              List Property
            </Link>
            <Link
              href="/contact"
              className="text-sm font-semibold bg-gold text-navy px-4 py-2 rounded-lg hover:bg-gold-600 transition-all duration-200"
            >
              Sign In
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/10">
            <nav className="flex flex-col gap-1 mt-4">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    pathname === href
                      ? 'bg-gold/20 text-gold'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {label}
                </Link>
              ))}
              <div className="flex gap-2 mt-3 px-4">
                <Link
                  href="/listings"
                  className="flex-1 text-center text-sm font-semibold border border-gold/60 text-gold py-2 rounded-lg hover:bg-gold hover:text-navy transition-all"
                >
                  List Property
                </Link>
                <Link
                  href="/contact"
                  className="flex-1 text-center text-sm font-semibold bg-gold text-navy py-2 rounded-lg hover:bg-gold-600 transition-all"
                >
                  Sign In
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
