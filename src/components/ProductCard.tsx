"use client"

import { motion } from "framer-motion"
import { FaShoppingCart, FaHeart, FaEye } from "react-icons/fa"
import { useCart } from "@/context/CartContext"
import { Product } from "@/types/product"

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart()

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="group relative bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
      aria-label={`Product: ${product.name}`}
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => addToCart(product)}
            className="bg-white p-3 rounded-full text-pink-500 hover:bg-pink-500 hover:text-white transition-colors"
            aria-label={`Add ${product.name} to cart`}
          >
            <FaShoppingCart />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="bg-white p-3 rounded-full text-purple-500 hover:bg-purple-500 hover:text-white transition-colors"
            aria-label={`Add ${product.name} to wishlist`}
          >
            <FaHeart />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="bg-white p-3 rounded-full text-blue-500 hover:bg-blue-500 hover:text-white transition-colors"
            aria-label={`Quick view ${product.name}`}
          >
            <FaEye />
          </motion.button>
        </div>

        {/* Category Badge */}
        {product.category && (
          <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-purple-600">
            {product.category}
          </span>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2 line-clamp-1 group-hover:text-pink-500 transition-colors">
          {product.name}
        </h3>
        
        <div className="flex justify-between items-center">
          <div>
            <span className="text-2xl font-bold text-pink-500">
              ${product.price}
            </span>
            {product.price > 50 && (
              <span className="ml-2 text-xs line-through text-gray-400">
                ${(product.price * 1.2).toFixed(2)}
              </span>
            )}
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => addToCart(product)}
            className="bg-linear-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:from-purple-600 hover:to-pink-600 transition-colors shadow-md"
            aria-label={`Add ${product.name} to cart`}
          >
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.article>
  )
}