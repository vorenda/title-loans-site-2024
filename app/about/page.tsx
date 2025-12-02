import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us - Quick Title Loans',
  description: 'Learn about Quick Title Loans. Licensed in California and Florida, we provide fast, transparent title loan services. Trusted by over 10,000 customers.',
}

export default function AboutPage() {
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
            <li className="text-forest-800 font-medium">About Us</li>
          </ol>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-16 bg-forest-50 hero-pattern">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-display text-forest-900 mb-6">
              About Quick Title Loans
            </h1>
            <p className="text-xl text-forest-600">
              Trusted title loan services in California and Florida since 2010.
              We&apos;re committed to transparency, fair rates, and exceptional customer service.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-display text-forest-900 mb-6">Our Story</h2>
            <div className="prose prose-lg max-w-none text-forest-700">
              <p>
                Quick Title Loans was founded with a simple mission: to provide fast, fair, and transparent
                title loan services to customers who need cash quickly. We understand that life doesn&apos;t
                always go as planned, and sometimes you need financial help to get through unexpected challenges.
              </p>
              <p>
                Since our founding, we&apos;ve helped over 10,000 customers in California and Florida get the cash
                they need while keeping their vehicles. We&apos;re proud of our A+ rating with the Better Business
                Bureau and our commitment to responsible lending practices.
              </p>
              <p>
                Our team is made up of experienced financial professionals who understand the title loan industry
                inside and out. We believe in educating our customers about their options so they can make
                informed decisions about their financial future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-forest-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-display text-forest-900 mb-8 text-center">Our Values</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl p-8 shadow-sm border border-forest-100">
                <div className="w-12 h-12 bg-gold-100 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-gold-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-display text-forest-900 mb-3">Transparency</h3>
                <p className="text-forest-600">
                  No hidden fees, no surprises. We explain all terms and costs upfront so you know exactly
                  what you&apos;re getting into before you sign anything.
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-sm border border-forest-100">
                <div className="w-12 h-12 bg-forest-100 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-forest-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-display text-forest-900 mb-3">Speed</h3>
                <p className="text-forest-600">
                  We know you need cash fast. Our streamlined process gets you approved and funded as quickly
                  as possible - often the same day.
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-sm border border-forest-100">
                <div className="w-12 h-12 bg-gold-100 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-gold-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-display text-forest-900 mb-3">Respect</h3>
                <p className="text-forest-600">
                  We treat every customer with dignity and respect. We&apos;re here to help, not judge.
                  Your financial situation is your business.
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-sm border border-forest-100">
                <div className="w-12 h-12 bg-forest-100 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-forest-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-display text-forest-900 mb-3">Compliance</h3>
                <p className="text-forest-600">
                  We&apos;re fully licensed and regulated in every state we operate. We follow all applicable
                  laws and maintain the highest ethical standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-gold-500 mb-2">10,000+</div>
                <div className="text-forest-600">Customers Served</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-gold-500 mb-2">2</div>
                <div className="text-forest-600">States Licensed</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-gold-500 mb-2">15+</div>
                <div className="text-forest-600">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-gold-500 mb-2">A+</div>
                <div className="text-forest-600">BBB Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Licenses */}
      <section className="py-16 bg-forest-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-display text-forest-900 mb-8 text-center">Licenses & Certifications</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-forest-100">
                <h3 className="font-semibold text-forest-900 mb-2">California</h3>
                <p className="text-forest-600 text-sm">
                  Licensed by the California Department of Financial Protection and Innovation (DFPI).
                  Consumer Finance Lenders Law License.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-forest-100">
                <h3 className="font-semibold text-forest-900 mb-2">Florida</h3>
                <p className="text-forest-600 text-sm">
                  Licensed by the Florida Office of Financial Regulation (OFR).
                  Operating under Florida Statutes Chapter 537 (Title Loan Act).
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
            <h2 className="text-3xl md:text-4xl font-display mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-forest-100 mb-8">
              Experience the Quick Title Loans difference. Apply online or give us a call today.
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
