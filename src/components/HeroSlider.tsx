"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"

const images = [
  {
    url: "https://getcottoncandy.com/cdn/shop/files/DSC_7870_307dd3db-b1f1-4b9e-a6f2-2dbd57da3ed5_533x.jpg?v=1736149268",
    alt: "Girls fancy pink dress from Cotton Candy Pakistan",
  },
  {
    url: "https://0092store.pk/wp-content/uploads/2023/10/Girls-Korean-style-sequined-bow-fancy-shoes-PP.jpg",
    alt: "Girls Korean style sequined bow fancy shoes",
  },
  {
    url: "https://starlet.pk/cdn/shop/files/04006-006-EXP.jpg?v=1757009663",
    alt: "Pakistani boys casual shoes - espresso brown",
  },
  {
    url: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1200",
    alt: "Vibrant colorful party shoes for children"
  },
  {
    url: "https://toystorepakistan.pk/wp-content/uploads/2020/10/71Hiv2ME5AL._AC_SL1500_.jpg",
    alt: "Colorful toys collection from Pakistan",
  },
  {
  "url": "https://storelittlestars.com/cdn/shop/files/BoysShalwarKameez_BoysWaistcoatSuit_KidsShalwarKameezPakistan_Boys3PCSuit_LittleStarsKidsWear_BoysTraditionalDressPakistan_KidsEasternWearPakistan_BoysEidDress_4bfb6739-e9a7-4809-861b-3784ff437506_1080x.webp?v=1772262795",
  "alt": "pak elegant shalwar qameez collection"
}

]

// Reliable fallback images in case e-commerce links fail
const fallbackImages = [
  "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=1200",
  "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1200",
  "https://images.unsplash.com/photo-1511556820780-d912e42b4980?w=1200",
  "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=1200"
]

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loadedImages, setLoadedImages] = useState(images.map(img => img.url))
  const [imageErrors, setImageErrors] = useState<boolean[]>(new Array(images.length).fill(false))

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const handleImageError = (index: number) => {
    console.log(`Image failed to load: ${images[index].url}`)
    
    setImageErrors(prev => {
      const newErrors = [...prev]
      newErrors[index] = true
      return newErrors
    })

    // Use fallback image
    setLoadedImages(prev => {
      const newLoaded = [...prev]
      newLoaded[index] = fallbackImages[index % fallbackImages.length]
      return newLoaded
    })
  }

  return (
    <div className="relative h-150 overflow-hidden" aria-label="Hero slider with Pakistani kids collection">
      {/* Debug info - remove in production */}
      <div className="absolute top-4 left-4 bg-black/50 text-white p-2 rounded z-50 text-sm">
        Total Images: {images.length} | Current: {currentIndex + 1}
      </div>

      {/* Slider Images */}
      <motion.div
        className="flex h-full"
        animate={{ x: `-${currentIndex * 100}%` }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      >
        {images.map((img, i) => (
          <div
            key={i}
            className="relative min-w-full h-full"
            role="img"
            aria-label={img.alt}
          >
            <img
              src={loadedImages[i]}
              alt={img.alt}
              className="w-full h-full object-cover"
              loading={i === 0 ? "eager" : "lazy"}
              onError={() => handleImageError(i)}
            />
            <div className="absolute inset-0 bg-linear-to-r from-purple-900/30 to-pink-900/30" />
            
            {/* Show indicator for fallback images - remove in production */}
            {imageErrors[i] && (
              <div className="absolute top-4 right-4 bg-yellow-500 text-white px-2 py-1 rounded text-xs">
                Using Fallback
              </div>
            )}
          </div>
        ))}
      </motion.div>

      {/* Overlay Content - Updated for Pakistani theme */}
      <div className="absolute inset-0 flex items-center justify-center text-center">
        <div className="bg-white/30 backdrop-blur-md p-8 rounded-2xl shadow-xl max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-6xl font-bold text-white mb-4"
          >
            Pakistani Kids Collection
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-white/90 mb-8"
          >
            Traditional Dresses • Shoes • Toys
          </motion.p>
          <motion.a
            href="/products"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="inline-block bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-purple-600 hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl"
            aria-label="Shop now"
          >
            Shop Now
          </motion.a>
        </div>
      </div>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2">
        {images.map((_, i) => {
          const isSelected = i === currentIndex
          return (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                isSelected
                  ? "w-8 bg-white"
                  : "bg-white/50 hover:bg-white/80"
              }`}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={isSelected ? "true" : "false"}
            />
          )
        })}
      </div>
    </div>
  )
}