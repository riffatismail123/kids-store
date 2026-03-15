"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { FaTrash, FaPlus, FaImage, FaTag, FaDollarSign, FaBox } from "react-icons/fa"

type Product = {
  id: string
  name: string
  price: number
  category: string
  image: string
}

export default function Dashboard() {
  const router = useRouter()
  const [isAdmin, setIsAdmin] = useState(false)
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  // Form states
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [category, setCategory] = useState("")
  const [image, setImage] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  // Check admin status
  useEffect(() => {
    const adminStatus = localStorage.getItem("isAdmin")
    if (adminStatus !== "true") {
      router.push("/admin")
    } else {
      setIsAdmin(true)
      fetchProducts()
    }
  }, [router])

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products")
      const data = await res.json()
      setProducts(data)
    } catch (error) {
      console.error("Error fetching products:", error)
    } finally {
      setLoading(false)
    }
  }

  // Handle image change
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    setImage(file)
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    } else {
      setPreview(null)
    }
  }

  // Add new product
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)

    const formData = new FormData()
    formData.append("name", name)
    formData.append("price", price)
    formData.append("category", category)
    if (image) {
      formData.append("image", image)
    }

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData
      })

      if (res.ok) {
        alert("Product Added Successfully!")
        setName("")
        setPrice("")
        setCategory("")
        setImage(null)
        setPreview(null)
        fetchProducts() // Refresh the product list
      }
    } catch (error) {
      alert("Error adding product")
    } finally {
      setSubmitting(false)
    }
  }

  // Delete product
  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      try {
        const res = await fetch("/api/products/delete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id })
        })

        if (res.ok) {
          alert("Product deleted successfully!")
          fetchProducts() // Refresh the list
        }
      } catch (error) {
        alert("Error deleting product")
      }
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("isAdmin")
    router.push("/admin")
  }

  if (!isAdmin) return null

  return (
    <div className="min-h-screen bg-linear-to-b from-pink-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Admin Dashboard
          </h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
            aria-label="Logout from admin panel"
          >
            Logout
          </button>
        </div>

        {/* Add Product Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl p-6 mb-8"
        >
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <FaPlus className="text-pink-500" aria-hidden="true" /> Add New Product
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Product Name */}
              <div>
                <label htmlFor="product-name" className="block text-sm font-medium mb-1">
                  <FaTag className="inline mr-1 text-pink-500" aria-hidden="true" /> Product Name
                </label>
                <input
                  id="product-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter product name"
                  className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                  required
                />
              </div>

              {/* Price */}
              <div>
                <label htmlFor="product-price" className="block text-sm font-medium mb-1">
                  <FaDollarSign className="inline mr-1 text-pink-500" aria-hidden="true" /> Price
                </label>
                <input
                  id="product-price"
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Enter price"
                  className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                  required
                />
              </div>

              {/* Category */}
              <div>
                <label htmlFor="product-category" className="block text-sm font-medium mb-1">
                  <FaBox className="inline mr-1 text-pink-500" aria-hidden="true" /> Category
                </label>
                <select
                  id="product-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                  required
                  title="Select product category"
                >
                  <option value="">Select Category</option>
                  <option value="boys">Boys</option>
                  <option value="girls">Girls</option>
                  <option value="shoes">Shoes</option>
                  <option value="accessories">Accessories</option>
                </select>
              </div>

              {/* Image Upload */}
              <div>
                <label htmlFor="product-image" className="block text-sm font-medium mb-1">
                  <FaImage className="inline mr-1 text-pink-500" aria-hidden="true" /> Product Image
                </label>
                <input
                  id="product-image"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full p-2 border border-gray-200 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-pink-50 file:text-pink-700 hover:file:bg-pink-100"
                  required={!preview}
                  title="Upload product image"
                />
              </div>
            </div>

            {/* Image Preview */}
            {preview && (
              <div className="relative w-32 h-32">
                <img
                  src={preview}
                  alt="Preview of selected product image"
                  className="w-full h-full object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => {
                    setImage(null)
                    setPreview(null)
                  }}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600 transition-colors"
                  aria-label="Remove selected image"
                >
                  ×
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="bg-linear-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label={submitting ? "Adding product..." : "Add new product"}
            >
              {submitting ? "Adding..." : "Add Product"}
            </button>
          </form>
        </motion.div>

        {/* Products List */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-2xl shadow-xl p-6"
        >
          <h2 className="text-xl font-bold mb-4">Manage Products ({products.length})</h2>

          {loading ? (
            <div className="text-center py-8" role="status">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-pink-500 border-r-transparent"></div>
              <p className="mt-2 text-gray-600">Loading products...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              No products added yet. Add your first product above!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <AnimatePresence>
                {products.map((product) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-40 object-contain rounded-lg mb-3"
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=1200"
                      }}
                    />
                    <h3 className="font-semibold">{product.name}</h3>
                    <p className="text-pink-500 font-bold">${product.price}</p>
                    <p className="text-sm text-gray-500 capitalize mb-2">{product.category}</p>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="text-red-500 hover:text-red-700 text-sm flex items-center gap-1 transition-colors"
                      aria-label={`Delete ${product.name}`}
                    >
                      <FaTrash size={14} aria-hidden="true" /> Delete
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}