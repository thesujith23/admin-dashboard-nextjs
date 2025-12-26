"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export function Navbar() {
  const pathname = usePathname()

  const linkClass = (path) =>
    pathname.startsWith(path)
      ? "text-blue-600 font-semibold"
      : "text-gray-600 hover:text-blue-600"

  return (
    <nav className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex gap-6">
        <Link href="/dashboard" className={linkClass("/dashboard")}>
          Dashboard
        </Link>

        <Link href="/dashboard/users" className={linkClass("/dashboard/users")}>
          Users
        </Link>

        <Link
          href="/dashboard/products"
          className={linkClass("/dashboard/products")}
        >
          Products
        </Link>
      </div>
    </nav>
  )
}
