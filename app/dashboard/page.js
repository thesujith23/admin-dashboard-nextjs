
import { StatCard } from '../components/StatCard'

export const metadata={
    title:"Dashboard",
    description:"Admin dashboard overview"
}

export default async function DashboardPage(){
    const usersRes=await fetch("https://jsonplaceholder.typicode.com/users")
    const users=await usersRes.json()

    const productsRes=await fetch("https://fakestoreapi.com/products")
    const products=await productsRes.json()

    const totalUsers=users.length
    const totalProducts=products.length

    const averagePrice =
    products.reduce((sum, p) => sum + p.price, 0) /
    products.length

    return(
        <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">
        Dashboard Overview
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Total Users" value={totalUsers} />
        <StatCard label="Total Products" value={totalProducts} />
        <StatCard
          label="Average Product Price"
          value={`$${averagePrice.toFixed(2)}`}
        />
      </div>
    </div>

    )
}