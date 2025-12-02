import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Quick Title Loans terms of service. Read our terms and conditions for using our title loan services.',
}

export default function TermsPage() {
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
            <li className="text-forest-800 font-medium">Terms of Service</li>
          </ol>
        </div>
      </nav>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto prose prose-forest">
            <h1 className="text-4xl font-display text-forest-900 mb-8">Terms of Service</h1>

            <p className="text-forest-600 mb-6">Last updated: December 2024</p>

            <h2 className="text-2xl font-display text-forest-900 mt-8 mb-4">Acceptance of Terms</h2>
            <p>
              By accessing or using our services, you agree to be bound by these Terms of Service and all
              applicable laws and regulations.
            </p>

            <h2 className="text-2xl font-display text-forest-900 mt-8 mb-4">Eligibility</h2>
            <p>To use our services, you must:</p>
            <ul>
              <li>Be at least 18 years old</li>
              <li>Be a resident of California or Florida</li>
              <li>Own a vehicle with a clear title in your name</li>
              <li>Have valid government-issued identification</li>
            </ul>

            <h2 className="text-2xl font-display text-forest-900 mt-8 mb-4">Loan Terms</h2>
            <p>
              All loan terms, including interest rates, fees, and repayment schedules, will be disclosed
              to you before you sign any loan agreement. You are responsible for reading and understanding
              all loan documents before signing.
            </p>

            <h2 className="text-2xl font-display text-forest-900 mt-8 mb-4">Default and Repossession</h2>
            <p>
              If you fail to make payments as agreed, your vehicle may be subject to repossession. We will
              follow all applicable state laws regarding default notification and repossession procedures.
            </p>

            <h2 className="text-2xl font-display text-forest-900 mt-8 mb-4">Limitation of Liability</h2>
            <p>
              Quick Title Loans shall not be liable for any indirect, incidental, special, or consequential
              damages arising from your use of our services.
            </p>

            <h2 className="text-2xl font-display text-forest-900 mt-8 mb-4">Governing Law</h2>
            <p>
              These terms shall be governed by the laws of the state in which you reside (California or Florida).
            </p>

            <h2 className="text-2xl font-display text-forest-900 mt-8 mb-4">Contact</h2>
            <p>
              For questions about these Terms, contact us at{' '}
              <a href="mailto:legal@quicktitleloans.com" className="text-gold-600">
                legal@quicktitleloans.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
