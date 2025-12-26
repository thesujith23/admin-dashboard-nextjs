import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">
          Admin Dashboard
        </h1>
        <p className="text-gray-600 mb-6">
          Built with Next.js & Tailwind CSS
        </p>

        <Link
          href="/dashboard"
          className="px-6 py-3 bg-blue-600 text-white rounded-md"
        >
          Go to Dashboard
        </Link>
      </div>
    </div>
  )
}
