'use client'

import { useEffect } from 'react'
import Link from 'next/link'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('Application error:', error)
  }, [error])

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 bg-forest-50">
      <div className="text-center max-w-lg">
        <h1 className="text-6xl font-bold text-forest-300 mb-4">500</h1>
        <h2 className="text-2xl font-display text-forest-900 mb-4">Something Went Wrong</h2>
        <p className="text-forest-600 mb-8">
          We apologize for the inconvenience. Our team has been notified and is working to fix the issue.
        </p>

        <div className="space-y-4">
          <button
            onClick={reset}
            className="px-6 py-3 bg-gold-500 text-white rounded-lg hover:bg-gold-600 transition font-semibold"
          >
            Try Again
          </button>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-4">
            <Link
              href="/"
              className="px-6 py-3 border border-forest-300 text-forest-700 rounded-lg hover:bg-forest-100 transition font-semibold"
            >
              Go to Homepage
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 border border-forest-300 text-forest-700 rounded-lg hover:bg-forest-100 transition font-semibold"
            >
              Contact Support
            </Link>
          </div>
        </div>

        {process.env.NODE_ENV === 'development' && error.digest && (
          <p className="mt-8 text-xs text-forest-400">
            Error ID: {error.digest}
          </p>
        )}
      </div>
    </div>
  )
}
