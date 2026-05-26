'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { label: 'Services', href: '/services' },
    { label: 'Projects', href: '/projects' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <nav className="absolute w-full top-0 left-0 z-50 bg-transparent border-none">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center group-hover:bg-accent transition-colors duration-300">
              <span className="text-primary-foreground font-bold text-lg">A</span>
            </div>
            <span className="font-bold text-xl text-white tracking-wide">AtlasBuild</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-12">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/90 text-sm font-medium hover:text-accent transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/contact"
              className="bg-accent text-accent-foreground px-6 py-2.5 rounded-sm hover:opacity-90 transition-opacity font-semibold text-sm"
            >
              Request Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-white hover:text-accent transition-colors duration-200 z-50 relative"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Fullscreen Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-black/95 backdrop-blur-xl lg:hidden flex flex-col justify-between px-8 pt-28 pb-12 transition-all duration-500 ease-in-out ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        {/* Navigation Links */}
        <div className="flex flex-col space-y-6 pt-8">
          {navLinks.map((link, idx) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-display text-4xl font-bold tracking-tight text-white hover:text-accent transition-all duration-300 block transform ${
                isOpen ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
              }`}
              style={{ transitionDelay: `${idx * 75}ms` }}
              onClick={() => setIsOpen(false)}
            >
              <span className="text-accent text-lg mr-4 font-sans font-medium">0{idx + 1}.</span>
              {link.label}
            </Link>
          ))}
          
          <div
            className={`pt-8 transform transition-all duration-500 ${
              isOpen ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
            }`}
            style={{ transitionDelay: `${navLinks.length * 75}ms` }}
          >
            <Link
              href="/contact"
              className="btn-primary w-full bg-accent text-accent-foreground px-6 py-4 rounded-sm hover:opacity-90 transition-opacity font-bold text-center block text-lg shadow-lg shadow-accent/20"
              onClick={() => setIsOpen(false)}
            >
              Request Quote
            </Link>
          </div>
        </div>

        {/* Footer Info inside Menu Drawer */}
        <div
          className={`border-t border-white/10 pt-8 space-y-6 transform transition-all duration-500 delay-300 ${
            isOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <div>
            <p className="text-xs uppercase tracking-wider font-semibold text-accent mb-2">Connect With Us</p>
            <a href="mailto:info@atlasbuild.com" className="text-white/80 hover:text-white transition-colors block text-sm mb-1">
              info@atlasbuild.com
            </a>
            <a href="tel:+15551234567" className="text-white/80 hover:text-white transition-colors block text-sm">
              +1 (555) 123-4567
            </a>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider font-semibold text-accent mb-2">Headquarters</p>
            <p className="text-white/60 text-sm">123 Construction Ave, New York, NY 10001</p>
          </div>
        </div>
      </div>
    </nav>
  )
}
