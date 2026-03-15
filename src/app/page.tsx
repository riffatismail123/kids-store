import HeroSlider from "@/components/HeroSlider"
import { prisma } from "@/lib/prisma"
import ProductCard from "@/components/ProductCard"
import Link from "next/link"
import { FaArrowRight } from "react-icons/fa"
import { Product } from "@/types/product"

export const dynamic = "force-dynamic";
export default async function Home() {
  const featuredProducts = await prisma.product.findMany({
    take: 4,
    orderBy: {
      id: 'desc'
    }
  }) as Product[]

  return (
    <div>
      <HeroSlider />

      {/* Featured Categories */}
      <section className="max-w-7xl mx-auto px-8 py-16" aria-labelledby="categories-heading">
        <h2 id="categories-heading" className="text-3xl font-bold text-center mb-12 bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Shop by Category
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Clothes", icon: "👕", color: "from-blue-400 to-blue-600", href: "/products?category=clothes" },
            { name: "Shoes", icon: "👟", color: "from-green-400 to-green-600", href: "/products?category=shoes" },
            { name: "Accessories", icon: "🧸", color: "from-yellow-400 to-yellow-600", href: "/products?category=accessories" }
          ].map((category, i) => (
            <Link
              key={i}
              href={category.href}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              aria-label={`Shop ${category.name} category`}
            >
              <div className={`bg-linear-to-r ${category.color} p-8 text-center`}>
                <span className="text-6xl mb-4 block transform group-hover:scale-110 transition-transform" aria-hidden="true">
                  {category.icon}
                </span>
                <h3 className="text-2xl font-bold text-white mb-2">{category.name}</h3>
                <p className="text-white/80">Shop Now →</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-8 py-16 bg-white/50 rounded-t-3xl" aria-labelledby="featured-heading">
        <div className="flex justify-between items-center mb-8">
          <h2 id="featured-heading" className="text-3xl font-bold bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Featured Products
          </h2>
          <Link
            href="/products"
            className="flex items-center gap-2 text-pink-500 hover:text-pink-600 font-semibold group"
            aria-label="View all products"
          >
            View All
            <FaArrowRight className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Special Offer Banner */}
      <section className="max-w-7xl mx-auto px-8 py-16" aria-labelledby="offer-heading">
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-purple-600 to-pink-600 p-12 text-center text-white">
          <div className="absolute inset-0 bg-black/10" aria-hidden="true" />
          <div className="relative z-10">
            <h2 id="offer-heading" className="text-4xl font-bold mb-4">Summer Special Offer!</h2>
            <p className="text-xl mb-8 opacity-90">Get 20% off on all kids collection</p>
            <Link
              href="/products"
              className="inline-block bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-purple-50 transition-colors shadow-lg"
              aria-label="Shop now for summer special offer"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}