'use client'
import React, { useState } from 'react'
import Link from 'next/link'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Work', href: '/work' },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <nav className="fixed top-5 left-1/2 -translate-x-1/2 w-[92%] max-w-4xl rounded-full z-50 bg-black/90 backdrop-blur-md text-white border border-white/10 shadow-2xl shadow-black/50">
      <div className="px-6 md:px-8 flex items-center justify-between h-12 md:h-14">
        
        {/* Logo */}
        <Link href="/" className="font-['c'] text-white text-base md:text-lg tracking-tight">
          Conquer
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-['Inter-regular'] text-white/60 text-[11px] tracking-wide hover:text-white transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <Link
          href="/contact"
          className="hidden md:inline-flex items-center justify-center px-5 py-1.5 bg-white text-black font-['Inter'] text-[11px] tracking-wide rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-105 active:scale-95"
        >
          Get in Touch
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1 p-2"
          aria-label="Toggle menu"
        >
          <span className={`block w-4 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[4.5px]' : ''}`} />
          <span className={`block w-4 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-4 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[4.5px]' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full mt-2 left-0 w-full bg-black/95 backdrop-blur-md rounded-[20px] overflow-hidden border border-white/10 transition-all duration-300 ${menuOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-3'}`}>
        <div className="flex flex-col items-center gap-4 py-5 px-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-['Inter-regular'] text-white/60 text-xs hover:text-white transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="mt-1 inline-flex items-center justify-center px-6 py-2 bg-white text-black font-['Inter'] text-xs tracking-wide rounded-full"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar