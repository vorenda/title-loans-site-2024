import Link from 'next/link'
import { Metadata } from 'next'
import { getAllStates } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Title Loan Locations - California & Florida',
  description: 'Find title loan services near you. We serve California and Florida with multiple locations. Fast approval, same-day funding available. Find your city.',
}

export default async function LocationsPage() {
  const states = await getAllStates()

  return (
    <>
      {/* Breadcrumbs */}
      <nav className="bg-forest-50 py-3 border-b border-forest-100">
        <div className="container mx-auto px-4">
          <ol className="flex items-center space-x-2 text-sm">
            <li>
              <Link href="/" className="text-forest-600 hover:text-forest-800">Home</Link>
            </li>
            <li className="text-forest-400">/</li>
            <li className="text-forest-800 font-medium">Locations</li>
          </ol>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-16 bg-forest-50 hero-pattern">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-display text-forest-900 mb-6">
              Find Title Loans Near You
            </h1>
            <p className="text-xl text-forest-600 mb-8">
              We proudly serve customers across {states.length} states with {states.reduce((acc, s) => acc + s.cities.length, 0)} locations.
              Select your state to get started.
            </p>
          </div>
        </div>
      </section>

      {/* States Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {states.map((state) => (
                <div key={state.slug} className="bg-white rounded-xl p-8 shadow-md border border-forest-100">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-3xl font-display text-forest-900">{state.name}</h2>
                    <span className="bg-forest-100 text-forest-700 px-3 py-1 rounded-full text-sm font-medium">
                      {state.cities.length} cities
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {state.cities.map((city) => (
                      <Link
                        key={city.slug}
                        href={`/locations/${state.slug}/${city.slug}`}
                        className="text-forest-700 hover:text-gold-600 font-medium transition-colors py-1"
                      >
                        {city.city}
                      </Link>
                    ))}
                  </div>

                  <Link
                    href={`/locations/${state.slug}`}
                    className="text-gold-600 hover:text-gold-700 font-semibold inline-flex items-center"
                  >
                    View All {state.name} Locations
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Local Matters */}
      <section className="py-16 bg-forest-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-display text-forest-900 mb-8 text-center">Why Choose a Local Title Loan Provider</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gold-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-display text-forest-900 mb-2">Local Expertise</h3>
                <p className="text-forest-600 text-sm">
                  Our team understands your local market and state regulations.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-forest-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-forest-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-display text-forest-900 mb-2">Faster Service</h3>
                <p className="text-forest-600 text-sm">
                  In-person visits mean faster appraisals and same-day funding.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gold-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-display text-forest-900 mb-2">Personal Touch</h3>
                <p className="text-forest-600 text-sm">
                  Work directly with people who care about your success.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-forest-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display mb-6">Don&apos;t See Your City Listed?</h2>
            <p className="text-xl text-forest-100 mb-8">
              We may still be able to help! Give us a call to discuss your options.
            </p>
            <Link
              href="/contact"
              className="bg-gold-500 hover:bg-gold-600 text-white px-8 py-4 rounded-lg font-bold text-lg btn inline-flex items-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              Apply Online Now
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
