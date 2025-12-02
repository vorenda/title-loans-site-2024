'use client'

export default function GlobalError({
  error: _error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  void _error // Acknowledge error param
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
          <div className="text-center max-w-lg">
            <h1 className="text-6xl font-bold text-gray-300 mb-4">Error</h1>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Critical Error</h2>
            <p className="text-gray-600 mb-8">
              A critical error occurred. Please try refreshing the page.
            </p>
            <button
              onClick={reset}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
            >
              Refresh Page
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}
