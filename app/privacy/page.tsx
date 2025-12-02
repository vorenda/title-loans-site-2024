import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Quick Title Loans privacy policy. Learn how we collect, use, and protect your personal information.',
}

export default function PrivacyPage() {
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
            <li className="text-forest-800 font-medium">Privacy Policy</li>
          </ol>
        </div>
      </nav>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto prose prose-forest">
            <h1 className="text-4xl font-display text-forest-900 mb-8">Privacy Policy</h1>

            <p className="text-forest-600 mb-6">Last updated: December 2024</p>

            <h2 className="text-2xl font-display text-forest-900 mt-8 mb-4">Information We Collect</h2>
            <p>
              We collect information you provide directly to us, including your name, contact information,
              financial information, and vehicle information when you apply for a title loan.
            </p>

            <h2 className="text-2xl font-display text-forest-900 mt-8 mb-4">How We Use Your Information</h2>
            <p>We use your information to:</p>
            <ul>
              <li>Process your loan application</li>
              <li>Communicate with you about your account</li>
              <li>Comply with legal obligations</li>
              <li>Improve our services</li>
            </ul>

            <h2 className="text-2xl font-display text-forest-900 mt-8 mb-4">Information Sharing</h2>
            <p>
              We do not sell your personal information. We may share your information with service providers
              who assist us in operating our business, with your consent, or as required by law.
            </p>

            <h2 className="text-2xl font-display text-forest-900 mt-8 mb-4">Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal information
              against unauthorized access, alteration, disclosure, or destruction.
            </p>

            <h2 className="text-2xl font-display text-forest-900 mt-8 mb-4">Your Rights</h2>
            <p>
              Depending on your location, you may have certain rights regarding your personal information,
              including the right to access, correct, or delete your data.
            </p>

            <h2 className="text-2xl font-display text-forest-900 mt-8 mb-4">Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us at{' '}
              <a href="mailto:privacy@quicktitleloans.com" className="text-gold-600">
                privacy@quicktitleloans.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
