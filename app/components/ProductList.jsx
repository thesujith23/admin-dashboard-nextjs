"use client"
import { useState } from "react"
import ProductCard from "./ProductCard"

export default function ProductList({ products }) {
  const [search, setSearch] = useState("")

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search products..."
        className="w-full mb-6 px-4 py-2 border rounded-md"
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  )
}
