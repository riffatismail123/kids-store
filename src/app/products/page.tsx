import { prisma } from "@/lib/prisma"
import ProductCard from "@/components/ProductCard"
import { Suspense } from "react"

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: {
      createdAt: 'desc'
    }
  })
  
  return (
    <div className="min-h-screen bg-linear-to-b from-pink-50 to-blue-50">
      {/* Header */}
      <div className="bg-white/50 backdrop-blur-sm border-b border-pink-100">
        <div className="max-w-7xl mx-auto px-8 py-12">
          <h1 className="text-4xl font-bold bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Our Collection
          </h1>
          <p className="text-gray-600">
            Discover trendy and comfortable outfits for your little ones
          </p>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        <Suspense fallback={<ProductsSkeleton />}>
          {products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No products available yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </Suspense>
      </div>
    </div>
  )
}

function ProductsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="bg-white rounded-2xl shadow-md h-96 animate-pulse">
          <div className="h-64 bg-gray-200 rounded-t-2xl" />
          <div className="p-4 space-y-3">
            <div className="h-6 bg-gray-200 rounded w-3/4" />
            <div className="h-8 bg-gray-200 rounded w-1/2" />
          </div>
        </div>
      ))}
    </div>
  )
}