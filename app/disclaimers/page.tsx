import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Disclaimers',
  description: 'Important disclaimers and disclosures about Quick Title Loans title loan services. APR information, lender disclosures, and risk warnings.',
}

export default function DisclaimersPage() {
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
            <li className="text-forest-800 font-medium">Disclaimers</li>
          </ol>
        </div>
      </nav>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-display text-forest-900 mb-8">Important Disclaimers</h1>

            <div className="space-y-8">
              <div className="bg-forest-50 rounded-xl p-8 border border-forest-100">
                <h2 className="text-2xl font-display text-forest-900 mb-4">APR Disclosure</h2>
                <p className="text-forest-700 leading-relaxed">
                  Annual Percentage Rates (APR) for title loans vary by state and typically range from 18% to 300%
                  or more. The actual APR for your loan will depend on your state of residence, loan amount, loan term,
                  and other factors. Title loans are short-term loans (typically 30 days) and should not be used as a
                  long-term financial solution. Not available in all states.
                </p>
              </div>

              <div className="bg-forest-50 rounded-xl p-8 border border-forest-100">
                <h2 className="text-2xl font-display text-forest-900 mb-4">Lender Disclosure</h2>
                <p className="text-forest-700 leading-relaxed">
                  Quick Title Loans is a marketing company and is not a direct lender. We connect customers with
                  licensed title loan lenders in their state. Loan approval and terms are subject to lender approval
                  based on your ability to repay, vehicle value, and other factors. Not all applicants will qualify.
                  Lenders may perform credit checks as part of the application process.
                </p>
              </div>

              <div className="bg-forest-50 rounded-xl p-8 border border-forest-100">
                <h2 className="text-2xl font-display text-forest-900 mb-4">Repossession Warning</h2>
                <p className="text-forest-700 leading-relaxed">
                  <strong>Important:</strong> If you fail to make payments on your title loan, your vehicle may be
                  repossessed by the lender. Vehicle repossession can occur after you miss a single payment, though
                  most states require lenders to provide notice and opportunity to cure defaults. Please carefully
                  consider your ability to repay before taking out a title loan.
                </p>
              </div>

              <div className="bg-forest-50 rounded-xl p-8 border border-forest-100">
                <h2 className="text-2xl font-display text-forest-900 mb-4">State-Specific Information</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-forest-900 mb-2">California</h3>
                    <p className="text-forest-700 text-sm">
                      California lenders are licensed by the Department of Financial Protection and Innovation (DFPI).
                      Title loans in California are regulated under the California Financing Law (CFL) and may be
                      structured as larger loans to comply with state requirements.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-forest-900 mb-2">Florida</h3>
                    <p className="text-forest-700 text-sm">
                      Florida lenders operate under the Florida Title Loan Act (Chapter 537, Florida Statutes).
                      Maximum APR in Florida: 30% on the first $2,000, 24% on $2,000-$3,000, and 18% on amounts over $3,000.
                      Florida provides specific consumer protections including right-to-cure provisions before repossession.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-forest-50 rounded-xl p-8 border border-forest-100">
                <h2 className="text-2xl font-display text-forest-900 mb-4">Alternatives to Title Loans</h2>
                <p className="text-forest-700 mb-4">
                  Before taking out a title loan, consider these alternatives which may offer lower interest rates:
                </p>
                <ul className="list-disc list-inside text-forest-700 space-y-2">
                  <li>Personal loans from banks or credit unions</li>
                  <li>Credit card cash advances</li>
                  <li>Employer salary advances</li>
                  <li>Emergency assistance programs</li>
                  <li>Negotiating payment plans with creditors</li>
                  <li>Borrowing from friends or family</li>
                </ul>
              </div>

              <div className="bg-gold-50 rounded-xl p-8 border border-gold-200">
                <h2 className="text-2xl font-display text-forest-900 mb-4">Financial Counseling Resources</h2>
                <p className="text-forest-700 mb-4">
                  If you&apos;re struggling with debt, free financial counseling is available:
                </p>
                <ul className="text-forest-700 space-y-2">
                  <li>
                    <strong>National Foundation for Credit Counseling:</strong>{' '}
                    <a href="https://www.nfcc.org" target="_blank" rel="noopener noreferrer" className="text-gold-600">
                      www.nfcc.org
                    </a>
                  </li>
                  <li>
                    <strong>Consumer Financial Protection Bureau:</strong>{' '}
                    <a href="https://www.consumerfinance.gov" target="_blank" rel="noopener noreferrer" className="text-gold-600">
                      www.consumerfinance.gov
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
