export const dynamic = "force-dynamic"

import UserList from '../../components/UserList'

export const metadata = {
  title: "Users",
  description: "Users management",
}

export default async function UsersPage() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/users"
  )

  if (!res.ok) {
    throw new Error("Failed to fetch users")
  }

  const users = await res.json()

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">
        Users
      </h1>

      {/* Client Component */}
      <UserList users={users} />
    </div>
  )
}
