import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us - Apply for a Title Loan',
  description: 'Contact Quick Title Loans to apply for a title loan. Fill out our online form or find your local office. Fast approval, same-day funding available.',
}

export default function ContactPage() {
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
            <li className="text-forest-800 font-medium">Contact</li>
          </ol>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-16 bg-forest-50 hero-pattern">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-display text-forest-900 mb-6">
              Get Started Today
            </h1>
            <p className="text-xl text-forest-600 mb-8">
              Fill out the form below or{' '}
              <Link href="/locations" className="text-gold-600 hover:text-gold-700 font-semibold">
                find your local office
              </Link>{' '}
              to speak with a representative.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Contact Info */}
              <div className="md:col-span-1">
                <h2 className="text-2xl font-display text-forest-900 mb-6">Contact Information</h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-forest-900 mb-2">Local Offices</h3>
                    <Link
                      href="/locations"
                      className="text-gold-600 hover:text-gold-700 font-medium"
                    >
                      Find Your Local Number
                    </Link>
                  </div>

                  <div>
                    <h3 className="font-semibold text-forest-900 mb-2">Email</h3>
                    <a
                      href="mailto:info@quicktitleloans.com"
                      className="text-gold-600 hover:text-gold-700"
                    >
                      info@quicktitleloans.com
                    </a>
                  </div>

                  <div>
                    <h3 className="font-semibold text-forest-900 mb-2">Hours</h3>
                    <div className="text-forest-600 text-sm space-y-1">
                      <p>Monday - Friday: 9am - 6pm</p>
                      <p>Saturday: 10am - 4pm</p>
                      <p>Sunday: Closed</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-forest-900 mb-2">Locations</h3>
                    <div className="space-y-2">
                      <Link href="/locations/california" className="block text-gold-600 hover:text-gold-700">
                        California Locations
                      </Link>
                      <Link href="/locations/florida" className="block text-gold-600 hover:text-gold-700">
                        Florida Locations
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form */}
              <div className="md:col-span-2">
                <div className="bg-forest-50 rounded-xl p-8 border border-forest-100">
                  <h2 className="text-2xl font-display text-forest-900 mb-6">Application Form</h2>

                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-semibold text-forest-800 mb-2">
                          First Name *
                        </label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          required
                          className="w-full px-4 py-3 rounded-lg border border-forest-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-200 outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-semibold text-forest-800 mb-2">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          required
                          className="w-full px-4 py-3 rounded-lg border border-forest-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-200 outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-semibold text-forest-800 mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          className="w-full px-4 py-3 rounded-lg border border-forest-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-200 outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-forest-800 mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          className="w-full px-4 py-3 rounded-lg border border-forest-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-200 outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="state" className="block text-sm font-semibold text-forest-800 mb-2">
                          State *
                        </label>
                        <select
                          id="state"
                          name="state"
                          required
                          className="w-full px-4 py-3 rounded-lg border border-forest-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-200 outline-none transition-all"
                        >
                          <option value="">Select state...</option>
                          <option value="california">California</option>
                          <option value="florida">Florida</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="loanAmount" className="block text-sm font-semibold text-forest-800 mb-2">
                          Desired Loan Amount
                        </label>
                        <select
                          id="loanAmount"
                          name="loanAmount"
                          className="w-full px-4 py-3 rounded-lg border border-forest-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-200 outline-none transition-all"
                        >
                          <option value="">Select amount...</option>
                          <option value="500-1000">$500 - $1,000</option>
                          <option value="1000-2500">$1,000 - $2,500</option>
                          <option value="2500-5000">$2,500 - $5,000</option>
                          <option value="5000-10000">$5,000 - $10,000</option>
                          <option value="10000+">$10,000+</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="vehicleInfo" className="block text-sm font-semibold text-forest-800 mb-2">
                        Vehicle Information (Year, Make, Model)
                      </label>
                      <input
                        type="text"
                        id="vehicleInfo"
                        name="vehicleInfo"
                        placeholder="e.g., 2018 Honda Accord"
                        className="w-full px-4 py-3 rounded-lg border border-forest-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-200 outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold text-forest-800 mb-2">
                        Additional Information
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        className="w-full px-4 py-3 rounded-lg border border-forest-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-200 outline-none transition-all"
                      />
                    </div>

                    <div className="flex items-start">
                      <input
                        type="checkbox"
                        id="consent"
                        name="consent"
                        required
                        className="mt-1 mr-3"
                      />
                      <label htmlFor="consent" className="text-sm text-forest-600">
                        I consent to be contacted about title loan services. I understand that title loans are
                        short-term loans with high interest rates and that my vehicle may be at risk if I fail
                        to make payments. *
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-gold-500 hover:bg-gold-600 text-white py-4 rounded-lg font-bold text-lg btn"
                    >
                      Submit Application
                    </button>

                    <p className="text-sm text-forest-500 text-center">
                      By submitting this form, you agree to our{' '}
                      <Link href="/privacy" className="text-gold-600 hover:underline">Privacy Policy</Link>
                      {' '}and{' '}
                      <Link href="/terms" className="text-gold-600 hover:underline">Terms of Service</Link>.
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-16 bg-forest-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-display text-forest-900 mb-8 text-center">What to Expect</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gold-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold font-mono">
                  1
                </div>
                <h3 className="font-display text-forest-900 mb-2">Quick Response</h3>
                <p className="text-forest-600 text-sm">
                  A loan specialist will contact you within 30 minutes during business hours.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gold-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold font-mono">
                  2
                </div>
                <h3 className="font-display text-forest-900 mb-2">Vehicle Assessment</h3>
                <p className="text-forest-600 text-sm">
                  We&apos;ll discuss your vehicle and determine your potential loan amount.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gold-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold font-mono">
                  3
                </div>
                <h3 className="font-display text-forest-900 mb-2">Get Your Cash</h3>
                <p className="text-forest-600 text-sm">
                  Once approved, receive your funds same day or next business day.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
