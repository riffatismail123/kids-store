"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { FaShoppingCart, FaHeart, FaUser, FaLock, FaSignOutAlt, FaCrown } from "react-icons/fa"
import { useCart } from "@/context/CartContext"
import { useState, useEffect } from "react"

export default function Navbar() {
  const { totalItems } = useCart()
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    // Check if admin is logged in
    const adminStatus = localStorage.getItem("isAdmin")
    setIsAdmin(adminStatus === "true")
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("isAdmin")
    setIsAdmin(false)
    window.location.href = "/"
  }

  return (
    <nav className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-pink-100 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        
        <Link href="/" className="group" aria-label="KidsStore Home">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-3xl font-bold bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
          >
            KidsStore
          </motion.div>
        </Link>

        <div className="flex gap-8 items-center">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/products">Products</NavLink>
          <NavLink href="/contact">Contact</NavLink>
          
          {/* Admin Dashboard Link - Only visible when logged in */}
          {isAdmin && (
            <>
              <NavLink href="/admin/dashboard">
                <span className="flex items-center gap-1">
                  <FaCrown className="text-yellow-500" />
                  Dashboard
                </span>
              </NavLink>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 text-red-500 hover:text-red-600 font-medium transition-colors"
              >
                <FaSignOutAlt size={16} />
                Logout
              </button>
            </>
          )}

          <div className="flex gap-4 items-center">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="text-gray-600 hover:text-pink-500 transition-colors p-2"
              aria-label="Wishlist"
            >
              <FaHeart size={20} />
            </motion.button>

            <Link href="/cart" aria-label={`Shopping cart with ${totalItems} items`}>
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="relative cursor-pointer p-2"
              >
                <FaShoppingCart size={22} className="text-gray-600 hover:text-pink-500 transition-colors" />
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold"
                    aria-label={`${totalItems} items in cart`}
                  >
                    {totalItems}
                  </motion.span>
                )}
              </motion.div>
            </Link>

            {!isAdmin ? (
              <Link href="/admin">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-gray-600 hover:text-purple-500 transition-colors p-2"
                  aria-label="Admin Login"
                >
                  <FaLock size={20} />
                </motion.button>
              </Link>
            ) : (
              <div className="w-8 h-8 bg-linear-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                A
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href}>
      <motion.span
        whileHover={{ y: -2 }}
        className="text-gray-600 hover:text-pink-500 font-medium transition-colors cursor-pointer relative group"
      >
        {children}
        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-pink-500 group-hover:w-full transition-all duration-300" />
      </motion.span>
    </Link>
  )
}