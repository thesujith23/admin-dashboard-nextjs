export async function generateMetadata({ params }) {
  const { id } = await params

  return {
    title: `User ${id}`,
    description: `Details of user ${id}`,
  }
}

export default async function UserDetailsPage({ params }) {
  const { id } = await params

  const res = await fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`
  )

  if (!res.ok) {
    throw new Error("Failed to fetch user")
  }

  const user = await res.json()

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">
        {user.name}
      </h1>

      <div className="space-y-2 text-gray-700">
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Company:</strong> {user.company.name}</p>
        <p><strong>Website:</strong> {user.website}</p>
      </div>

      <a
        href="/dashboard/users"
        className="inline-block mt-8 text-blue-600 hover:underline"
      >
        ← Back to Users
      </a>
    </div>
  )
}
