import Link from 'next/link'
import { Metadata } from 'next'
import { getAllServices, getAllStates } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Quick Title Loans - Fast Cash Using Your Vehicle Title',
  description: 'Get cash fast with title loans. Licensed in California and Florida. Keep driving your car while you pay. Same-day approval available. Apply online or call now.',
}

export default async function HomePage() {
  const services = await getAllServices()
  const states = await getAllStates()

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden hero-pattern bg-forest-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display text-forest-900 mb-6 leading-tight">
              Get Cash Fast with Your Vehicle Title
            </h1>

            <p className="text-xl md:text-2xl text-forest-700 mb-8 font-light">
              Keep driving while you pay. Licensed in California and Florida.{' '}
              <span className="font-semibold">Same-day approval available.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                href="/contact"
                className="bg-gold-500 hover:bg-gold-600 text-white px-8 py-4 rounded-lg font-bold text-lg btn inline-flex items-center justify-center"
              >
                Apply Now - Get Started
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/locations"
                className="bg-forest-800 hover:bg-forest-900 text-white px-8 py-4 rounded-lg font-bold text-lg btn inline-flex items-center justify-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                Find Your Local Office
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              <div className="trust-badge bg-white rounded-lg p-4 shadow-sm border border-forest-100 text-center">
                <div className="w-12 h-12 bg-forest-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <svg className="w-6 h-6 text-forest-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div className="text-xs font-semibold text-forest-800">State Licensed</div>
              </div>

              <div className="trust-badge bg-white rounded-lg p-4 shadow-sm border border-forest-100 text-center">
                <div className="w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <svg className="w-6 h-6 text-gold-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="text-xs font-semibold text-forest-800">Fast Approval</div>
              </div>

              <div className="trust-badge bg-white rounded-lg p-4 shadow-sm border border-forest-100 text-center">
                <div className="w-12 h-12 bg-forest-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <svg className="w-6 h-6 text-forest-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <div className="text-xs font-semibold text-forest-800">Secure Process</div>
              </div>

              <div className="trust-badge bg-white rounded-lg p-4 shadow-sm border border-forest-100 text-center">
                <div className="w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <svg className="w-6 h-6 text-gold-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <div className="text-xs font-semibold text-forest-800">10,000+ Customers</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display text-forest-900 mb-4">Our Title Loan Services</h2>
            <p className="text-xl text-forest-600 max-w-2xl mx-auto">
              Flexible loan options to meet your financial needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {services.slice(0, 6).map((service) => (
              <div key={service.slug} className="service-card bg-white rounded-xl p-8 shadow-md border border-forest-100">
                <div className="w-16 h-16 bg-forest-100 rounded-lg flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-forest-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-display text-forest-900 mb-4">{service.name}</h3>
                <p className="text-forest-600 mb-6">
                  {service.shortDescription}
                </p>
                <Link href={`/services/${service.slug}`} className="text-gold-600 hover:text-gold-700 font-semibold inline-flex items-center">
                  Learn More
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center text-gold-600 hover:text-gold-700 font-semibold text-lg"
            >
              View All Services
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-forest-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display text-forest-900 mb-4">How It Works</h2>
            <p className="text-xl text-forest-600 max-w-2xl mx-auto">
              Get cash in as little as 24 hours with our simple 3-step process
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-gold-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-bold font-mono">
                  1
                </div>
                <h3 className="text-2xl font-display text-forest-900 mb-4">Apply Online or Call</h3>
                <p className="text-forest-600">
                  Fill out our simple online application or call us directly. Takes less than 10 minutes.
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-gold-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-bold font-mono">
                  2
                </div>
                <h3 className="text-2xl font-display text-forest-900 mb-4">Get Approved</h3>
                <p className="text-forest-600">
                  We&apos;ll review your application and vehicle information. Most approvals within 1 hour.
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-gold-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-bold font-mono">
                  3
                </div>
                <h3 className="text-2xl font-display text-forest-900 mb-4">Receive Cash</h3>
                <p className="text-forest-600">
                  Sign your loan documents and get your cash. You keep driving your vehicle!
                </p>
              </div>
            </div>

            <div className="mt-12 text-center">
              <Link
                href="/contact"
                className="bg-gold-500 hover:bg-gold-600 text-white px-8 py-4 rounded-lg font-bold text-lg btn inline-flex items-center"
              >
                Start Your Application Now
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display text-forest-900 mb-4">Why Choose Quick Title Loans</h2>
            <p className="text-xl text-forest-600 max-w-2xl mx-auto">
              We&apos;re committed to providing transparent, fast, and reliable service
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-forest-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-forest-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-display text-forest-900 mb-2">Licensed & Regulated</h3>
              <p className="text-forest-600 text-sm">
                Fully licensed in California and Florida. We follow all state regulations.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gold-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-display text-forest-900 mb-2">Competitive Rates</h3>
              <p className="text-forest-600 text-sm">
                We offer some of the most competitive rates in the industry. See APR disclosures.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-forest-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-forest-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-display text-forest-900 mb-2">Fast Funding</h3>
              <p className="text-forest-600 text-sm">
                Same-day approvals available. Get your cash as soon as tomorrow.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gold-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                </svg>
              </div>
              <h3 className="text-xl font-display text-forest-900 mb-2">Keep Your Car</h3>
              <p className="text-forest-600 text-sm">
                Continue driving your vehicle while you repay your loan. No disruption.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section id="locations" className="py-20 bg-forest-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display text-forest-900 mb-4">Serving California & Florida</h2>
            <p className="text-xl text-forest-600 max-w-2xl mx-auto">
              Licensed to serve customers across two great states
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {states.map((state) => (
              <div key={state.slug} className="bg-white rounded-xl p-8 shadow-md border border-forest-100">
                <h3 className="text-3xl font-display text-forest-900 mb-6">{state.name} Locations</h3>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {state.cities.slice(0, 6).map((city) => (
                    <Link
                      key={city.slug}
                      href={`/locations/${state.slug}/${city.slug}`}
                      className="city-card text-forest-700 hover:text-gold-600 font-medium transition-colors"
                    >
                      {city.city}
                    </Link>
                  ))}
                </div>
                <Link
                  href={`/locations/${state.slug}`}
                  className="text-gold-600 hover:text-gold-700 font-semibold inline-flex items-center"
                >
                  View All {state.name} Cities
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display text-forest-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-forest-600 max-w-2xl mx-auto">
              Real reviews from real customers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-forest-50 rounded-xl p-8 border border-forest-100">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-gold-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-forest-700 mb-4 italic">
                &quot;I needed cash fast and Quick Title Loans came through. The process was simple and they were very professional. Got my money the same day!&quot;
              </blockquote>
              <div className="font-semibold text-forest-900">Maria G.</div>
              <div className="text-sm text-forest-600">Los Angeles, CA</div>
            </div>

            <div className="bg-forest-50 rounded-xl p-8 border border-forest-100">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-gold-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-forest-700 mb-4 italic">
                &quot;Great experience! They explained everything clearly and the rates were better than I expected. Plus I got to keep driving my car.&quot;
              </blockquote>
              <div className="font-semibold text-forest-900">James T.</div>
              <div className="text-sm text-forest-600">Tampa, FL</div>
            </div>

            <div className="bg-forest-50 rounded-xl p-8 border border-forest-100">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-gold-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-forest-700 mb-4 italic">
                &quot;Highly recommend! The team was friendly and helpful. They worked with me to find the best loan terms for my situation.&quot;
              </blockquote>
              <div className="font-semibold text-forest-900">Sarah L.</div>
              <div className="text-sm text-forest-600">San Diego, CA</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="apply" className="py-20 bg-forest-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-display mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-forest-100 mb-8">
              Get the cash you need today. Apply online or find your local office for a personalized quote.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-gold-500 hover:bg-gold-600 text-white px-8 py-4 rounded-lg font-bold text-lg btn"
              >
                Apply Online Now
              </Link>
              <Link
                href="/locations"
                className="bg-white hover:bg-forest-50 text-forest-800 px-8 py-4 rounded-lg font-bold text-lg btn"
              >
                Find a Location
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
