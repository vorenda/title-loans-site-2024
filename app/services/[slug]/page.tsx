import Link from 'next/link'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAllServices, getService } from '@/lib/data'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const services = await getAllServices()
  return services.map((service) => ({
    slug: service.slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const service = await getService(slug)

  if (!service) {
    return { title: 'Service Not Found' }
  }

  return {
    title: `${service.name} - Fast Cash, Easy Approval`,
    description: service.shortDescription,
  }
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params
  const service = await getService(slug)
  const allServices = await getAllServices()

  if (!service) {
    notFound()
  }

  const relatedServices = allServices.filter(s => s.slug !== slug).slice(0, 3)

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
              <Link href="/services" className="text-forest-600 hover:text-forest-800">Services</Link>
            </li>
            <li className="text-forest-400">/</li>
            <li className="text-forest-800 font-medium">{service.name}</li>
          </ol>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-16 bg-forest-50 hero-pattern">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-display text-forest-900 mb-6">
                {service.name}
              </h1>
              <p className="text-xl text-forest-600 mb-8 max-w-2xl mx-auto">
                {service.shortDescription}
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
            </div>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="bg-forest-50 rounded-xl p-6 text-center border border-forest-100">
                <div className="text-sm text-forest-600 mb-1">Loan Range</div>
                <div className="text-2xl font-bold text-forest-900">{service.typicalLoanRange}</div>
              </div>
              <div className="bg-forest-50 rounded-xl p-6 text-center border border-forest-100">
                <div className="text-sm text-forest-600 mb-1">APR Range</div>
                <div className="text-2xl font-bold text-forest-900">{service.typicalAPRRange}</div>
              </div>
              <div className="bg-forest-50 rounded-xl p-6 text-center border border-forest-100">
                <div className="text-sm text-forest-600 mb-1">Term Length</div>
                <div className="text-2xl font-bold text-forest-900">{service.termLength}</div>
              </div>
            </div>

            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-display text-forest-900 mb-6">About {service.name}</h2>
              <p className="text-forest-700 leading-relaxed whitespace-pre-line">
                {service.longDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-16 bg-forest-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-display text-forest-900 mb-8 text-center">Key Benefits</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {service.keyBenefits.map((benefit, index) => (
                <div key={index} className="flex items-start bg-white rounded-lg p-4 border border-forest-100">
                  <svg className="w-6 h-6 text-gold-500 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-forest-700">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-display text-forest-900 mb-12 text-center">How to Get {service.name}</h2>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gold-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold font-mono">
                  1
                </div>
                <h3 className="font-display text-forest-900 mb-2">Apply</h3>
                <p className="text-sm text-forest-600">Fill out our quick online form or call us</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gold-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold font-mono">
                  2
                </div>
                <h3 className="font-display text-forest-900 mb-2">Submit Docs</h3>
                <p className="text-sm text-forest-600">Provide title, ID, and proof of income</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gold-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold font-mono">
                  3
                </div>
                <h3 className="font-display text-forest-900 mb-2">Get Approved</h3>
                <p className="text-sm text-forest-600">Fast approval based on vehicle value</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gold-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold font-mono">
                  4
                </div>
                <h3 className="font-display text-forest-900 mb-2">Get Cash</h3>
                <p className="text-sm text-forest-600">Receive funds same day or next day</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 bg-forest-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-display text-forest-900 mb-8 text-center">Other Services You May Like</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedServices.map((related) => (
                <Link
                  key={related.slug}
                  href={`/services/${related.slug}`}
                  className="bg-white rounded-xl p-6 shadow-sm border border-forest-100 hover:shadow-md transition-shadow"
                >
                  <h3 className="font-display text-forest-900 mb-2">{related.name}</h3>
                  <p className="text-sm text-forest-600 mb-4">{related.shortDescription.substring(0, 80)}...</p>
                  <span className="text-gold-600 font-semibold text-sm inline-flex items-center">
                    Learn More
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Locations CTA */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-display text-forest-900 mb-4">Find a Location Near You</h2>
            <p className="text-forest-600 mb-8">
              We offer {service.name.toLowerCase()} in California and Florida. Find your nearest location to get started.
            </p>
            <Link
              href="/locations"
              className="inline-flex items-center bg-forest-800 hover:bg-forest-900 text-white px-8 py-4 rounded-lg font-bold text-lg btn"
            >
              View All Locations
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-forest-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display mb-6">Ready to Apply for {service.name}?</h2>
            <p className="text-xl text-forest-100 mb-8">
              Get the cash you need today. Apply online in minutes or call us now.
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
                Find Your Local Office
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
