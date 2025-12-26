export async function generateMetadata({ params }) {
  const { id } = await params

  return {
    title: `Product ${id}`,
    description: `Details of product ${id}`,
  }
}

export default async function ProductDetailsPage({ params }) {
  const { id } = await params

  const res = await fetch(
    `https://fakestoreapi.com/products/${id}`
  )

  if (!res.ok) {
    throw new Error("Failed to fetch product")
  }

  const product = await res.json()

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <img
        src={product.image}
        alt={product.title}
        className="h-64 mx-auto object-contain mb-6"
      />

      <h1 className="text-2xl font-bold mb-4">
        {product.title}
      </h1>

      <p className="text-gray-700 mb-4">
        {product.description}
      </p>

      <p className="text-xl font-semibold">
        ${product.price}
      </p>

      <a
        href="/dashboard/products"
        className="inline-block mt-6 text-blue-600 hover:underline"
      >
        ← Back to Products
      </a>
    </div>
  )
}
