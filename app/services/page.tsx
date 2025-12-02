import Link from 'next/link'
import { Metadata } from 'next'
import { getAllServices } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Title Loan Services - All Loan Options',
  description: 'Explore our title loan services including auto title loans, motorcycle title loans, RV title loans, same-day loans, refinancing, and more. Find the right solution for your needs.',
}

export default async function ServicesPage() {
  const services = await getAllServices()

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
            <li className="text-forest-800 font-medium">Services</li>
          </ol>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-16 bg-forest-50 hero-pattern">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-display text-forest-900 mb-6">
              Our Title Loan Services
            </h1>
            <p className="text-xl text-forest-600 mb-8">
              Flexible loan options to meet your financial needs. Choose the service that works best for you.
            </p>
            <Link
              href="/locations"
              className="inline-flex items-center text-gold-600 hover:text-gold-700 font-semibold"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              Find your local office for personalized assistance
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {services.map((service) => (
              <div key={service.slug} className="service-card bg-white rounded-xl p-8 shadow-md border border-forest-100">
                <div className="w-16 h-16 bg-forest-100 rounded-lg flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-forest-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-display text-forest-900 mb-4">{service.name}</h2>
                <p className="text-forest-600 mb-4">
                  {service.shortDescription}
                </p>
                <div className="space-y-2 mb-6 text-sm">
                  <div className="flex justify-between text-forest-600">
                    <span>Loan Range:</span>
                    <span className="font-medium text-forest-800">{service.typicalLoanRange}</span>
                  </div>
                  <div className="flex justify-between text-forest-600">
                    <span>APR Range:</span>
                    <span className="font-medium text-forest-800">{service.typicalAPRRange}</span>
                  </div>
                  <div className="flex justify-between text-forest-600">
                    <span>Term:</span>
                    <span className="font-medium text-forest-800">{service.termLength}</span>
                  </div>
                </div>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-gold-600 hover:text-gold-700 font-semibold inline-flex items-center"
                >
                  Learn More
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-forest-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display mb-6">Not Sure Which Service Is Right for You?</h2>
            <p className="text-xl text-forest-100 mb-8">
              Our team is here to help. Call us for a free consultation and we&apos;ll help you find the best option for your situation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/locations"
                className="bg-gold-500 hover:bg-gold-600 text-white px-8 py-4 rounded-lg font-bold text-lg btn inline-flex items-center justify-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                Find Your Local Office
              </Link>
              <Link
                href="/contact"
                className="bg-white hover:bg-forest-50 text-forest-800 px-8 py-4 rounded-lg font-bold text-lg btn"
              >
                Apply Online
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
