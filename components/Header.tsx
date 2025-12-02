'use client'

import Link from 'next/link'
import { useState } from 'react'

interface HeaderProps {
  services: Array<{ name: string; slug: string }>
  states: Array<{ name: string; slug: string; cityCount: number }>
  phone?: string
}

export function Header({ services, states, phone }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  return (
    <>
      <header className="site-header fixed top-0 left-0 right-0 bg-white border-b border-forest-100 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-forest-800 rounded-lg flex items-center justify-center">
                <span className="text-gold-400 text-2xl font-bold">Q</span>
              </div>
              <span className="font-display text-xl text-forest-900">Quick Title Loans</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {/* Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setActiveDropdown('services')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link href="/services" className="text-forest-700 hover:text-forest-900 font-medium flex items-center">
                  Services
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </Link>
                {activeDropdown === 'services' && (
                  <div className="absolute top-full left-0 w-64 bg-white shadow-lg rounded-lg py-2 mt-1 border border-forest-100">
                    {services.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="block px-4 py-2 text-forest-700 hover:bg-forest-50 hover:text-forest-900"
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Locations Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setActiveDropdown('locations')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link href="/locations" className="text-forest-700 hover:text-forest-900 font-medium flex items-center">
                  Locations
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </Link>
                {activeDropdown === 'locations' && (
                  <div className="absolute top-full left-0 w-56 bg-white shadow-lg rounded-lg py-2 mt-1 border border-forest-100">
                    {states.map((state) => (
                      <Link
                        key={state.slug}
                        href={`/locations/${state.slug}`}
                        className="flex justify-between px-4 py-2 text-forest-700 hover:bg-forest-50 hover:text-forest-900"
                      >
                        <span>{state.name}</span>
                        <span className="text-forest-400 text-sm">{state.cityCount} cities</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/about" className="text-forest-700 hover:text-forest-900 font-medium">
                About
              </Link>

              <Link href="/contact" className="text-forest-700 hover:text-forest-900 font-medium">
                Contact
              </Link>
            </nav>

            {/* Desktop Phone CTA */}
            {phone ? (
              <a
                href={`tel:${phone.replace(/[^\d]/g, '')}`}
                className="hidden lg:flex items-center space-x-2 bg-gold-500 hover:bg-gold-600 text-white px-6 py-3 rounded-lg font-semibold btn"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>{phone}</span>
              </a>
            ) : (
              <Link
                href="/locations"
                className="hidden lg:flex items-center space-x-2 bg-gold-500 hover:bg-gold-600 text-white px-6 py-3 rounded-lg font-semibold btn"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                <span>Find Your Location</span>
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6 text-forest-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-forest-100 py-4">
            <div className="container mx-auto px-4 space-y-4">
              <Link href="/" className="block text-forest-800 font-medium py-2" onClick={() => setMobileMenuOpen(false)}>
                Home
              </Link>
              <Link href="/services" className="block text-forest-800 font-medium py-2" onClick={() => setMobileMenuOpen(false)}>
                Services
              </Link>
              <Link href="/locations" className="block text-forest-800 font-medium py-2" onClick={() => setMobileMenuOpen(false)}>
                Locations
              </Link>
              <Link href="/about" className="block text-forest-800 font-medium py-2" onClick={() => setMobileMenuOpen(false)}>
                About
              </Link>
              <Link href="/contact" className="block text-forest-800 font-medium py-2" onClick={() => setMobileMenuOpen(false)}>
                Contact
              </Link>
              {phone ? (
                <a
                  href={`tel:${phone.replace(/[^\d]/g, '')}`}
                  className="block bg-gold-500 text-white text-center py-3 rounded-lg font-bold"
                >
                  Call {phone}
                </a>
              ) : (
                <Link
                  href="/locations"
                  className="block bg-gold-500 text-white text-center py-3 rounded-lg font-bold"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Find Your Location
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-forest-100 p-4 lg:hidden z-40 shadow-lg">
        {phone ? (
          <a
            href={`tel:${phone.replace(/[^\d]/g, '')}`}
            className="block bg-gold-500 hover:bg-gold-600 text-white text-center py-4 rounded-lg font-bold text-lg"
          >
            <span className="flex items-center justify-center space-x-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>Call Now - Get Cash Fast</span>
            </span>
          </a>
        ) : (
          <Link
            href="/contact"
            className="block bg-gold-500 hover:bg-gold-600 text-white text-center py-4 rounded-lg font-bold text-lg"
          >
            <span className="flex items-center justify-center space-x-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span>Apply Now - Get Cash Fast</span>
            </span>
          </Link>
        )}
      </div>
    </>
  )
}
