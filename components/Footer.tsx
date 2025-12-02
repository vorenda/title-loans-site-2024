import Link from 'next/link'

interface FooterProps {
  services: Array<{ name: string; slug: string }>
  states: Array<{ name: string; slug: string }>
  phone?: string
}

export function Footer({ services, states, phone }: FooterProps) {
  const currentYear = new Date().getFullYear()

  return (
    <>
      {/* YMYL Disclaimer Section */}
      <section className="py-12 bg-forest-900 text-forest-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-display text-white mb-6 text-center">Important Disclosure Information</h3>

            <div className="bg-forest-800 rounded-lg p-6 mb-6 border border-forest-700">
              <h4 className="font-bold text-white mb-3 font-mono">APR Disclosure</h4>
              <p className="text-sm leading-relaxed">
                Annual Percentage Rates (APR) for title loans vary by state and typically range from 18% to 300% or more.
                The actual APR for your loan will depend on your state of residence, loan amount, and other factors.
                Title loans are short-term loans and should not be used as a long-term financial solution. Not available in all states.
              </p>
            </div>

            <div className="bg-forest-800 rounded-lg p-6 mb-6 border border-forest-700">
              <h4 className="font-bold text-white mb-3 font-mono">Lender Disclosure</h4>
              <p className="text-sm leading-relaxed">
                Quick Title Loans is a marketing company and is not a lender. We connect customers with licensed title loan
                lenders in their state. Loan approval and terms are subject to lender approval. Not all applicants will qualify.
                Lenders may perform credit checks as part of the application process.
              </p>
            </div>

            <div className="bg-forest-800 rounded-lg p-6 mb-6 border border-forest-700">
              <h4 className="font-bold text-white mb-3 font-mono">State Availability</h4>
              <p className="text-sm leading-relaxed">
                Currently serving California and Florida. Availability of services and loan terms may vary by location.
                Some services may not be available in all areas within these states. Check with our representatives for
                specific availability in your area.
              </p>
            </div>

            <div className="bg-forest-800 rounded-lg p-6 border border-forest-700">
              <h4 className="font-bold text-white mb-3 font-mono">Consumer Protection</h4>
              <p className="text-sm leading-relaxed">
                All lending activities are conducted in accordance with state and federal regulations. California lenders
                are licensed by the Department of Financial Protection and Innovation. Florida lenders operate under
                Florida Statutes Chapter 537. For questions about your loan or to file a complaint, contact your state&apos;s
                regulatory agency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <footer className="bg-forest-800 text-forest-100 pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Company Info */}
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gold-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">Q</span>
                </div>
                <span className="font-display text-xl text-white">Quick Title Loans</span>
              </div>
              <p className="text-sm text-forest-200">
                Fast, reliable title loans in California and Florida. Licensed and regulated.
              </p>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-display text-white mb-4">Services</h4>
              <ul className="space-y-2 text-sm">
                {services.slice(0, 6).map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="hover:text-gold-400 transition-colors"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/services" className="text-gold-400 hover:text-gold-300">
                    View All Services
                  </Link>
                </li>
              </ul>
            </div>

            {/* Locations */}
            <div>
              <h4 className="font-display text-white mb-4">Locations</h4>
              <ul className="space-y-2 text-sm">
                {states.map((state) => (
                  <li key={state.slug}>
                    <Link
                      href={`/locations/${state.slug}`}
                      className="hover:text-gold-400 transition-colors"
                    >
                      {state.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/locations" className="text-gold-400 hover:text-gold-300">
                    View All Locations
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-display text-white mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
                {phone ? (
                  <li>
                    <a href={`tel:${phone.replace(/[^\d]/g, '')}`} className="hover:text-gold-400 transition-colors">
                      {phone}
                    </a>
                  </li>
                ) : (
                  <li>
                    <Link href="/locations" className="text-gold-400 hover:text-gold-300 transition-colors">
                      Find Your Local Number
                    </Link>
                  </li>
                )}
                <li>Monday - Friday: 9am - 6pm</li>
                <li>Saturday: 10am - 4pm</li>
                <li>Sunday: Closed</li>
              </ul>
              <div className="mt-4 space-y-2 text-sm">
                <Link href="/about" className="block hover:text-gold-400 transition-colors">
                  About Us
                </Link>
                <Link href="/contact" className="block hover:text-gold-400 transition-colors">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>

          {/* Legal Links */}
          <div className="border-t border-forest-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-sm text-forest-300">
                &copy; {currentYear} Quick Title Loans. All rights reserved.
              </div>
              <div className="flex space-x-6 text-sm">
                <Link href="/privacy" className="hover:text-gold-400 transition-colors">Privacy Policy</Link>
                <Link href="/terms" className="hover:text-gold-400 transition-colors">Terms of Service</Link>
                <Link href="/disclaimers" className="hover:text-gold-400 transition-colors">Disclaimers</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Spacer for mobile sticky CTA */}
      <div className="h-20 lg:hidden" />
    </>
  )
}
