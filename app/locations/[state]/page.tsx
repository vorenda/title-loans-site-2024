import Link from 'next/link'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAllStates, getState, getAllServices } from '@/lib/data'

interface PageProps {
  params: Promise<{ state: string }>
}

export async function generateStaticParams() {
  const states = await getAllStates()
  return states.map((state) => ({
    state: state.slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { state: stateSlug } = await params
  const state = await getState(stateSlug)

  if (!state) {
    return { title: 'State Not Found' }
  }

  return {
    title: `Title Loans in ${state.name} - ${state.cities.length} Locations`,
    description: `Find title loans in ${state.name}. We have ${state.cities.length} locations across ${state.name}. Fast approval, same-day funding, competitive rates. Apply online or visit us today.`,
  }
}

export default async function StatePage({ params }: PageProps) {
  const { state: stateSlug } = await params
  const state = await getState(stateSlug)
  const services = await getAllServices()

  if (!state) {
    notFound()
  }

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
            <li>
              <Link href="/locations" className="text-forest-600 hover:text-forest-800">Locations</Link>
            </li>
            <li className="text-forest-400">/</li>
            <li className="text-forest-800 font-medium">{state.name}</li>
          </ol>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-16 bg-forest-50 hero-pattern">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-display text-forest-900 mb-6">
              Title Loans in {state.name}
            </h1>
            <p className="text-xl text-forest-600 mb-8">
              Serving {state.cities.length} cities across {state.name}. Get fast cash using your vehicle title with same-day approval available.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-gold-500 hover:bg-gold-600 text-white px-8 py-4 rounded-lg font-bold text-lg btn inline-flex items-center justify-center"
              >
                Apply Now
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <a href="#cities" className="bg-forest-800 hover:bg-forest-900 text-white px-8 py-4 rounded-lg font-bold text-lg btn">
                Find Your City
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Title Loans in State */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-display text-forest-900 mb-6">About Title Loans in {state.name}</h2>
            <div className="prose prose-lg max-w-none text-forest-700">
              <p>
                Quick Title Loans is proud to serve customers throughout {state.name}. Whether you&apos;re in a major city
                or a smaller community, we&apos;re here to help you get the cash you need when you need it most.
              </p>
              <p>
                Our {state.name} title loan services offer competitive rates, fast approval, and the convenience of
                keeping your vehicle while you repay. We understand {state.name} residents face unique financial
                challenges, and we&apos;re committed to providing transparent, fair lending services.
              </p>
              <p>
                All our lending activities in {state.name} comply with state regulations. We&apos;re fully licensed
                and regulated to ensure you receive the protection you deserve as a borrower.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Available */}
      <section className="py-16 bg-forest-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-display text-forest-900 mb-8 text-center">Our Services in {state.name}</h2>
            <p className="text-center text-forest-600 mb-8">
              All services are available at every {state.name} location:
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.slice(0, 6).map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="bg-white rounded-lg p-4 shadow-sm border border-forest-100 hover:shadow-md transition-shadow"
                >
                  <h3 className="font-semibold text-forest-900 mb-1">{service.name}</h3>
                  <p className="text-sm text-forest-600">{service.typicalLoanRange}</p>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link href="/services" className="text-gold-600 hover:text-gold-700 font-semibold inline-flex items-center">
                View All Services
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* State Compliance */}
      {state.compliance && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-display text-forest-900 mb-8 text-center">
                {state.name} Title Loan Regulations
              </h2>
              <div className="bg-forest-50 rounded-xl p-8 border border-forest-100">
                <div className="mb-6">
                  <h3 className="font-semibold text-forest-900 mb-2">Regulatory Body</h3>
                  <p className="text-forest-700">{state.compliance.regulatoryBody}</p>
                  {state.compliance.regulatoryUrl && (
                    <a
                      href={state.compliance.regulatoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gold-600 hover:text-gold-700 text-sm"
                    >
                      Visit Official Website
                    </a>
                  )}
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold text-forest-900 mb-2">Rate Structure</h3>
                  <ul className="space-y-1">
                    {state.compliance.rateStructure.map((rate, index) => (
                      <li key={index} className="text-forest-700 text-sm flex items-start">
                        <svg className="w-4 h-4 text-gold-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {rate}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold text-forest-900 mb-2">Consumer Protections</h3>
                  <ul className="space-y-1">
                    {state.compliance.consumerProtections.map((protection, index) => (
                      <li key={index} className="text-forest-700 text-sm flex items-start">
                        <svg className="w-4 h-4 text-forest-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        {protection}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-forest-100 rounded-lg p-4 text-sm text-forest-700">
                  <strong>Disclaimer:</strong> {state.compliance.disclaimer}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Cities Grid */}
      <section id="cities" className="py-16 bg-forest-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-display text-forest-900 mb-8 text-center">
              Cities We Serve in {state.name}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {state.cities.map((city) => (
                <Link
                  key={city.slug}
                  href={`/locations/${state.slug}/${city.slug}`}
                  className="bg-white rounded-lg p-4 text-center shadow-sm border border-forest-100 hover:shadow-md hover:border-gold-300 transition-all"
                >
                  <span className="font-medium text-forest-800">{city.city}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-display text-forest-900 mb-8 text-center">{state.name} Title Loan FAQ</h2>
            <div className="space-y-4">
              <div className="bg-forest-50 rounded-lg p-6">
                <h3 className="font-semibold text-forest-900 mb-2">Are title loans legal in {state.name}?</h3>
                <p className="text-forest-700">
                  Yes, title loans are legal in {state.name} when provided by licensed lenders who comply with state
                  regulations. We are fully licensed and regulated in {state.name}.
                </p>
              </div>
              <div className="bg-forest-50 rounded-lg p-6">
                <h3 className="font-semibold text-forest-900 mb-2">How much can I borrow in {state.name}?</h3>
                <p className="text-forest-700">
                  Loan amounts in {state.name} typically range from $500 to $10,000, depending on your vehicle&apos;s value
                  and your ability to repay. We lend 25-50% of your vehicle&apos;s appraised value.
                </p>
              </div>
              <div className="bg-forest-50 rounded-lg p-6">
                <h3 className="font-semibold text-forest-900 mb-2">How do I apply in {state.name}?</h3>
                <p className="text-forest-700">
                  You can apply online 24/7 or visit any of our {state.cities.length} {state.name} locations in person.
                  Online applications are typically processed within one business day.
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
            <h2 className="text-3xl md:text-4xl font-display mb-6">Ready to Get Started in {state.name}?</h2>
            <p className="text-xl text-forest-100 mb-8">
              Apply online now or select your city above to learn more about title loans in your area.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-gold-500 hover:bg-gold-600 text-white px-8 py-4 rounded-lg font-bold text-lg btn"
              >
                Apply Online Now
              </Link>
              <Link
                href={`/locations/${stateSlug}`}
                className="bg-white hover:bg-forest-50 text-forest-800 px-8 py-4 rounded-lg font-bold text-lg btn"
              >
                View All Cities
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
