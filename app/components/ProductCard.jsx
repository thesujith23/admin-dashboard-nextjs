import Link from "next/link"

export default function ProductCard({ product }) {
  return (
    <Link
      href={`/dashboard/products/${product.id}`}
      className="block bg-white border rounded-xl p-4 hover:shadow-md transition"
    >
      <img
        src={product.image}
        alt={product.title}
        className="h-40 mx-auto object-contain mb-4"
      />

      <h2 className="text-black text-sm font-semibold line-clamp-2">
        {product.title}
      </h2>

      <p className="text-gray-500 mt-2 font-bold">
        ${product.price}
      </p>
    </Link>
  )
}
