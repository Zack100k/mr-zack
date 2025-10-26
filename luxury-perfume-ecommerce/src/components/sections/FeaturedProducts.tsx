'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ChevronLeft, ChevronRight, ShoppingBag, Heart, Eye } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { getFeaturedProducts } from '@/data/products'
import { useCart } from '@/lib/context/CartContext'
import { toast } from '@/components/ui/Toaster'

export default function FeaturedProducts() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null)
  const { addItem } = useCart()
  
  const featuredProducts = getFeaturedProducts()
  const productsPerSlide = 3
  const totalSlides = Math.ceil(featuredProducts.length / productsPerSlide)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price)
  }

  const handleAddToCart = (product: any) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity: 1,
    })
    toast(`${product.name} added to cart`, 'success')
  }

  const getCurrentSlideProducts = () => {
    const startIndex = currentSlide * productsPerSlide
    return featuredProducts.slice(startIndex, startIndex + productsPerSlide)
  }

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Featured <span className="gradient-text-gold">Collections</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover our handpicked selection of luxury fragrances, 
            crafted for those who appreciate the finest things in life.
          </p>
        </motion.div>

        {/* Products Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          <div className="flex justify-center md:justify-end mb-8 gap-4">
            <button
              onClick={prevSlide}
              className="p-3 bg-gray-800 hover:bg-gray-700 rounded-full transition-colors duration-300 hover:text-yellow-500"
              disabled={totalSlides <= 1}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="p-3 bg-gray-800 hover:bg-gray-700 rounded-full transition-colors duration-300 hover:text-yellow-500"
              disabled={totalSlides <= 1}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Products Grid */}
          <div className="overflow-hidden">
            <motion.div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                <div
                  key={slideIndex}
                  className="w-full flex-shrink-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                  {featuredProducts
                    .slice(slideIndex * productsPerSlide, (slideIndex + 1) * productsPerSlide)
                    .map((product, productIndex) => (
                      <motion.div
                        key={product.id}
                        className="card-product group cursor-pointer"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: productIndex * 0.2 }}
                        onHoverStart={() => setHoveredProduct(product.id)}
                        onHoverEnd={() => setHoveredProduct(null)}
                      >
                        {/* Product Image */}
                        <div className="relative aspect-square overflow-hidden">
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          
                          {/* Badges */}
                          <div className="absolute top-4 left-4 space-y-2">
                            {product.isNew && (
                              <span className="bg-green-500 text-black px-3 py-1 rounded-full text-xs font-semibold">
                                NEW
                              </span>
                            )}
                            {product.isBestSeller && (
                              <span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-xs font-semibold">
                                BEST SELLER
                              </span>
                            )}
                          </div>

                          {/* Quick Actions */}
                          <div className="absolute top-4 right-4 space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <button className="p-2 bg-black/50 backdrop-blur-sm rounded-full hover:bg-yellow-500/20 transition-colors">
                              <Heart className="w-5 h-5 text-white hover:text-yellow-500" />
                            </button>
                            <Link
                              href={`/products/${product.id}`}
                              className="p-2 bg-black/50 backdrop-blur-sm rounded-full hover:bg-yellow-500/20 transition-colors flex"
                            >
                              <Eye className="w-5 h-5 text-white hover:text-yellow-500" />
                            </Link>
                          </div>

                          {/* Hover Overlay */}
                          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>

                        {/* Product Info */}
                        <div className="p-6">
                          <div className="mb-4">
                            <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-yellow-500 transition-colors">
                              {product.name}
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">
                              {product.description}
                            </p>
                          </div>

                          {/* Price */}
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl font-bold text-yellow-500">
                                {formatPrice(product.price)}
                              </span>
                              {product.compareAtPrice && (
                                <span className="text-gray-500 line-through">
                                  {formatPrice(product.compareAtPrice)}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1">
                              <span className="text-yellow-400">★</span>
                              <span className="text-sm text-gray-400">
                                {product.rating} ({product.reviewCount})
                              </span>
                            </div>
                          </div>

                          {/* Add to Cart Button */}
                          <motion.button
                            onClick={() => handleAddToCart(product)}
                            className="w-full btn-primary flex items-center justify-center gap-2"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <ShoppingBag className="w-5 h-5" />
                            Add to Cart
                          </motion.button>
                        </div>
                      </motion.div>
                    ))}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Dots Indicator */}
          {totalSlides > 1 && (
            <div className="flex justify-center mt-8 gap-2">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                    index === currentSlide ? 'bg-yellow-500' : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Link href="/shop" className="btn-secondary">
            View All Products
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
