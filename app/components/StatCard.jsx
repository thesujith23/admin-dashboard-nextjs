export function StatCard({ label, value }) {
  return (
    <div className="bg-white border rounded-xl p-6 shadow-sm">
      <p className="text-sm text-gray-500">
        {label}
      </p>
      <h2 className="text-black text-3xl font-bold mt-2">
        {value}
      </h2>
    </div>
  )
}
