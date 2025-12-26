import Link from "next/link"

export default function UserCard({ user }) {
  return (
    <Link
      href={`/dashboard/users/${user.id}`}
      className="block p-6 bg-white border rounded-xl hover:shadow-md transition"
    >
      <h2 className="text-black font-semibold text-lg">
        {user.name}
      </h2>
      <p className="text-sm text-gray-600">
        {user.email}
      </p>
    </Link>
  )
}
