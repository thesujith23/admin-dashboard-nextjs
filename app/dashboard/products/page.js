export const dynamic = "force-dynamic"

import ProductList from '../../components/ProductList'

export const metadata = {
  title: "Products",
  description: "Products management",
}

export default async function ProductsPage() {
  const res = await fetch("https://fakestoreapi.com/products",{ cache: "no-store" })

  if (!res.ok) {
    throw new Error("Failed to fetch products")
  }

  const products = await res.json()

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">
        Products
      </h1>

      {/* Client Component */}
      <ProductList products={products} />
    </div>
  )
}
