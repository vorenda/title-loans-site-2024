import Link from 'next/link'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAllStates, getState, getCityPage, getAllServices, getCitiesByState } from '@/lib/data'

interface PageProps {
  params: Promise<{ state: string; city: string }>
}

export async function generateStaticParams() {
  const states = await getAllStates()
  const params: Array<{ state: string; city: string }> = []

  for (const state of states) {
    for (const city of state.cities) {
      params.push({
        state: state.slug,
        city: city.slug,
      })
    }
  }

  return params
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { state: stateSlug, city: citySlug } = await params
  const cityPage = await getCityPage(stateSlug, citySlug)

  if (!cityPage) {
    return { title: 'City Not Found' }
  }

  return {
    title: cityPage.metaTitle,
    description: cityPage.metaDescription,
  }
}

export default async function CityPage({ params }: PageProps) {
  const { state: stateSlug, city: citySlug } = await params
  const state = await getState(stateSlug)
  const cityPage = await getCityPage(stateSlug, citySlug)
  const services = await getAllServices()
  const stateCities = await getCitiesByState(stateSlug)

  if (!state || !cityPage) {
    notFound()
  }

  // Get local phone from either nap.phone or localPhone field
  const cityPageWithPhone = cityPage as typeof cityPage & { localPhone?: string }
  const localPhone = cityPage.nap?.phone || cityPageWithPhone.localPhone

  // Schema markup for FinancialService
  const schemaMarkup = cityPage.schema || {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    "name": `Quick Title Loans ${cityPage.cityName}`,
    "description": cityPage.metaDescription,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": cityPage.nap?.street || "",
      "addressLocality": cityPage.cityName,
      "addressRegion": cityPage.stateAbbr,
      "postalCode": cityPage.nap?.zip || "",
      "addressCountry": "US"
    },
    "telephone": cityPage.nap?.phone || "",
    "areaServed": cityPage.cityName
  }

  // Breadcrumb schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://quicktitleloans.com" },
      { "@type": "ListItem", "position": 2, "name": "Locations", "item": "https://quicktitleloans.com/locations" },
      { "@type": "ListItem", "position": 3, "name": state.name, "item": `https://quicktitleloans.com/locations/${stateSlug}` },
      { "@type": "ListItem", "position": 4, "name": cityPage.cityName, "item": `https://quicktitleloans.com/locations/${stateSlug}/${citySlug}` }
    ]
  }

  return (
    <>
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Breadcrumbs */}
      <nav className="bg-forest-50 py-3 border-b border-forest-100">
        <div className="container mx-auto px-4">
          <ol className="flex items-center space-x-2 text-sm flex-wrap">
            <li>
              <Link href="/" className="text-forest-600 hover:text-forest-800">Home</Link>
            </li>
            <li className="text-forest-400">/</li>
            <li>
              <Link href="/locations" className="text-forest-600 hover:text-forest-800">Locations</Link>
            </li>
            <li className="text-forest-400">/</li>
            <li>
              <Link href={`/locations/${stateSlug}`} className="text-forest-600 hover:text-forest-800">{state.name}</Link>
            </li>
            <li className="text-forest-400">/</li>
            <li className="text-forest-800 font-medium">{cityPage.cityName}</li>
          </ol>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-16 bg-forest-50 hero-pattern">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-display text-forest-900 mb-6">
              {cityPage.headline}
            </h1>
            <p className="text-xl text-forest-600 mb-8">
              {cityPage.subheadline}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-gold-500 hover:bg-gold-600 text-white px-8 py-4 rounded-lg font-bold text-lg btn inline-flex items-center justify-center"
              >
                Apply Now for {cityPage.cityName} Cash
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              {localPhone && (
                <a
                  href={`tel:${localPhone.replace(/[^\d]/g, '')}`}
                  className="bg-forest-800 hover:bg-forest-900 text-white px-8 py-4 rounded-lg font-bold text-lg btn inline-flex items-center justify-center"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call {localPhone}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Local Proof Section - Anti-Doorway Content */}
      {cityPage.localProofSection && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-display text-forest-900 mb-6">{cityPage.localProofSection.headline}</h2>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <p className="text-forest-700 mb-6 leading-relaxed">
                    {cityPage.localProofSection.directions}
                  </p>

                  {cityPage.localProofSection.landmarks && cityPage.localProofSection.landmarks.length > 0 && (
                    <div className="mb-6">
                      <h3 className="font-semibold text-forest-900 mb-2">Nearby Landmarks</h3>
                      <ul className="space-y-1">
                        {cityPage.localProofSection.landmarks.map((landmark, i) => (
                          <li key={i} className="text-forest-600 flex items-start">
                            <svg className="w-4 h-4 text-gold-500 mr-2 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            </svg>
                            {landmark}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {cityPage.localProofSection.highways && (
                    <div className="mb-4">
                      <h3 className="font-semibold text-forest-900 mb-2">Highway Access</h3>
                      <p className="text-forest-600">{cityPage.localProofSection.highways}</p>
                      {cityPage.localProofSection.majorExits && (
                        <p className="text-forest-600 text-sm mt-1">Exit: {cityPage.localProofSection.majorExits}</p>
                      )}
                    </div>
                  )}
                </div>

                <div className="bg-forest-50 rounded-xl p-6 border border-forest-100">
                  <h3 className="font-semibold text-forest-900 mb-4">Hours of Operation</h3>
                  {cityPage.localProofSection.hours && (
                    <div className="space-y-2 text-sm">
                      {Object.entries(cityPage.localProofSection.hours).map(([day, hours]) => (
                        <div key={day} className="flex justify-between">
                          <span className="text-forest-600">{day}</span>
                          <span className="text-forest-800 font-medium">{hours as string}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {cityPage.nap && localPhone && (
                    <div className="mt-6 pt-6 border-t border-forest-200">
                      <h3 className="font-semibold text-forest-900 mb-2">{cityPage.nap.name}</h3>
                      <p className="text-forest-600 text-sm mb-2">{cityPage.nap.formattedAddress}</p>
                      <a
                        href={`tel:${localPhone.replace(/[^\d]/g, '')}`}
                        className="text-gold-600 hover:text-gold-700 font-semibold"
                      >
                        {localPhone}
                      </a>
                    </div>
                  )}
                  {!cityPage.nap && localPhone && (
                    <div className="mt-6 pt-6 border-t border-forest-200">
                      <h3 className="font-semibold text-forest-900 mb-2">Contact</h3>
                      <a
                        href={`tel:${localPhone.replace(/[^\d]/g, '')}`}
                        className="text-gold-600 hover:text-gold-700 font-semibold"
                      >
                        {localPhone}
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Google Maps Embed */}
              {cityPage.nap?.mapUrl && (
                <div className="mt-8">
                  <iframe
                    src={cityPage.nap.mapUrl}
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="rounded-xl"
                  />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Services Section - Links UP to Pillar Pages */}
      <section className="py-16 bg-forest-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-display text-forest-900 mb-4 text-center">
              {cityPage.servicesSection?.headline || `Title Loan Services in ${cityPage.cityName}`}
            </h2>
            <p className="text-center text-forest-600 mb-8">
              {cityPage.servicesSection?.intro || `All our services are available at our ${cityPage.cityName} location:`}
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.slice(0, 6).map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="bg-white rounded-lg p-5 shadow-sm border border-forest-100 hover:shadow-md hover:border-gold-300 transition-all"
                >
                  <h3 className="font-semibold text-forest-900 mb-2">{service.name}</h3>
                  <p className="text-sm text-forest-600 mb-2">{service.shortDescription.substring(0, 80)}...</p>
                  <span className="text-gold-600 text-sm font-medium inline-flex items-center">
                    Learn More
                    <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* State Compliance Section - YMYL */}
      {cityPage.complianceSection && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-display text-forest-900 mb-4 text-center">
                {cityPage.complianceSection.headline}
              </h2>
              {cityPage.complianceSection.subheading && (
                <p className="text-center text-forest-600 mb-8">{cityPage.complianceSection.subheading}</p>
              )}

              <div className="bg-forest-50 rounded-xl p-8 border border-forest-100">
                <p className="text-forest-700 mb-6">{cityPage.complianceSection.intro}</p>

                {cityPage.complianceSection.keyProtections && cityPage.complianceSection.keyProtections.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-semibold text-forest-900 mb-3">Key Consumer Protections</h3>
                    <ul className="space-y-2">
                      {cityPage.complianceSection.keyProtections.map((protection, i) => (
                        <li key={i} className="text-forest-700 flex items-start">
                          <svg className="w-5 h-5 text-forest-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                          {protection}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {cityPage.complianceSection.whatToKnow && cityPage.complianceSection.whatToKnow.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-semibold text-forest-900 mb-3">What {cityPage.cityName} Residents Should Know</h3>
                    <div className="space-y-4">
                      {cityPage.complianceSection.whatToKnow.map((item, i) => (
                        <div key={i}>
                          <h4 className="font-medium text-forest-800">{item.title}</h4>
                          <p className="text-forest-600 text-sm">{item.content}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {cityPage.complianceSection.regulatoryBody && (
                  <div className="mb-6">
                    <h3 className="font-semibold text-forest-900 mb-2">Regulatory Body</h3>
                    <p className="text-forest-700">{cityPage.complianceSection.regulatoryBody}</p>
                    {cityPage.complianceSection.regulatoryUrl && (
                      <a
                        href={cityPage.complianceSection.regulatoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gold-600 hover:text-gold-700 text-sm"
                      >
                        Visit Official Website
                      </a>
                    )}
                  </div>
                )}

                <div className="bg-forest-100 rounded-lg p-4 text-sm text-forest-700">
                  <strong>Disclaimer:</strong> {cityPage.complianceSection.disclaimer}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      {cityPage.faqSection && cityPage.faqSection.length > 0 && (
        <section className="py-16 bg-forest-50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-display text-forest-900 mb-8 text-center">
                Frequently Asked Questions About Title Loans in {cityPage.cityName}
              </h2>
              <div className="space-y-4">
                {cityPage.faqSection.map((faq, index) => (
                  <div key={index} className="bg-white rounded-lg p-6 shadow-sm border border-forest-100">
                    <h3 className="font-semibold text-forest-900 mb-2">{faq.question}</h3>
                    <p className="text-forest-700">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Nearby Locations - Neural Mesh */}
      {cityPage.nearbyLocations && cityPage.nearbyLocations.cities && cityPage.nearbyLocations.cities.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-display text-forest-900 mb-4 text-center">
                {cityPage.nearbyLocations.headline}
              </h2>
              <p className="text-center text-forest-600 mb-8">{cityPage.nearbyLocations.intro}</p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {cityPage.nearbyLocations.cities.slice(0, 4).map((nearbyCity) => (
                  <Link
                    key={nearbyCity.slug}
                    href={nearbyCity.url || `/locations/${stateSlug}/${nearbyCity.slug}`}
                    className="bg-forest-50 rounded-lg p-4 text-center hover:bg-forest-100 transition-colors border border-forest-100"
                  >
                    <span className="font-medium text-forest-800">{nearbyCity.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Other Cities in State */}
      {stateCities.length > 1 && (
        <section className="py-16 bg-forest-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-display text-forest-900 mb-8 text-center">
                Other {state.name} Locations
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {stateCities
                  .filter(c => c.slug !== citySlug)
                  .slice(0, 8)
                  .map((city) => (
                    <Link
                      key={city.slug}
                      href={`/locations/${stateSlug}/${city.slug}`}
                      className="bg-white rounded-lg p-4 text-center shadow-sm border border-forest-100 hover:shadow-md transition-shadow"
                    >
                      <span className="font-medium text-forest-800">{city.cityName}</span>
                    </Link>
                  ))}
              </div>
              <div className="text-center mt-8">
                <Link
                  href={`/locations/${stateSlug}`}
                  className="text-gold-600 hover:text-gold-700 font-semibold inline-flex items-center"
                >
                  View All {state.name} Locations
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-forest-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display mb-6">
              {cityPage.ctaSection?.headline || `Ready to Get Cash in ${cityPage.cityName}?`}
            </h2>
            <p className="text-xl text-forest-100 mb-8">
              {cityPage.ctaSection?.subheadline || `Apply online now or visit our ${cityPage.cityName} location today.`}
            </p>

            {cityPage.nap && (
              <p className="text-forest-200 mb-6">
                {cityPage.nap.formattedAddress}
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={cityPage.ctaSection?.primaryCta?.url || "/contact"}
                className="bg-gold-500 hover:bg-gold-600 text-white px-8 py-4 rounded-lg font-bold text-lg btn"
              >
                {cityPage.ctaSection?.primaryCta?.text || "Apply Online Now"}
              </Link>
              {localPhone && (
                <a
                  href={`tel:${localPhone.replace(/[^\d]/g, '')}`}
                  className="bg-white hover:bg-forest-50 text-forest-800 px-8 py-4 rounded-lg font-bold text-lg btn"
                >
                  Call {localPhone}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
