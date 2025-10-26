'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, Eye, ShoppingBag, Star } from 'lucide-react'
import { useCart } from '@/lib/context/CartContext'
import { toast } from '@/components/ui/Toaster'
import type { Product } from '@/data/products'

interface ProductCardProps {
  product: Product
  viewMode?: 'grid' | 'list'
}

export default function ProductCard({ product, viewMode = 'grid' }: ProductCardProps) {
  const { addItem } = useCart()

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price)
  }

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity: 1,
    })
    
    toast(`${product.name} added to cart`, 'success')
  }

  const handleAddToWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toast(`${product.name} added to wishlist`, 'success')
  }

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) 
            ? 'text-yellow-500 fill-current' 
            : 'text-gray-400'
        }`}
      />
    ))
  }

  if (viewMode === 'list') {
    return (
      <motion.div
        className="card-product group hover:scale-[1.02] transition-all duration-300"
        whileHover={{ y: -2 }}
      >
        <Link href={`/products/${product.id}`} className="block">
          <div className="flex gap-6 p-6">
            {/* Product Image */}
            <div className="relative w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Badges */}
              <div className="absolute top-2 left-2 space-y-1">
                {product.isNew && (
                  <span className="bg-green-500 text-black px-2 py-1 rounded-full text-xs font-semibold">
                    NEW
                  </span>
                )}
                {product.isBestSeller && (
                  <span className="bg-yellow-500 text-black px-2 py-1 rounded-full text-xs font-semibold">
                    BESTSELLER
                  </span>
                )}
              </div>
            </div>

            {/* Product Info */}
            <div className="flex-1 space-y-3">
              <div>
                <h3 className="text-xl font-semibold text-white mb-1 group-hover:text-yellow-500 transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-400 text-sm mb-2">{product.brand}</p>
                <p className="text-gray-300 line-clamp-2">{product.description}</p>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex">{renderStars(product.rating)}</div>
                <span className="text-gray-400 text-sm">
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>

              {/* Features */}
              {product.features && (
                <div className="flex flex-wrap gap-2">
                  {product.features.slice(0, 3).map((feature, index) => (
                    <span
                      key={index}
                      className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Price and Actions */}
            <div className="flex flex-col justify-between items-end min-w-[160px]">
              <div className="text-right">
                <div className="text-2xl font-bold text-yellow-500 mb-1">
                  {formatPrice(product.price)}
                </div>
                {product.compareAtPrice && (
                  <div className="text-gray-500 line-through text-sm">
                    {formatPrice(product.compareAtPrice)}
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2 w-full">
                <button
                  onClick={handleAddToCart}
                  className="btn-primary text-sm py-2 px-4 flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Cart
                </button>
                
                <div className="flex gap-2">
                  <button
                    onClick={handleAddToWishlist}
                    className="flex-1 p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    <Heart className="w-4 h-4 text-white hover:text-yellow-500 mx-auto" />
                  </button>
                  <Link
                    href={`/products/${product.id}`}
                    className="flex-1 p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors flex items-center justify-center"
                  >
                    <Eye className="w-4 h-4 text-white hover:text-yellow-500" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    )
  }

  // Grid view (default)
  return (
    <motion.div
      className="card-product group cursor-pointer"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Link href={`/products/${product.id}`} className="block">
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
                BESTSELLER
              </span>
            )}
          </div>

          {/* Quick Actions */}
          <div className="absolute top-4 right-4 space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={handleAddToWishlist}
              className="p-2 bg-black/50 backdrop-blur-sm rounded-full hover:bg-yellow-500/20 transition-colors"
            >
              <Heart className="w-5 h-5 text-white hover:text-yellow-500" />
            </button>
            <div className="p-2 bg-black/50 backdrop-blur-sm rounded-full hover:bg-yellow-500/20 transition-colors">
              <Eye className="w-5 h-5 text-white hover:text-yellow-500" />
            </div>
          </div>

          {/* Sale Badge */}
          {product.compareAtPrice && (
            <div className="absolute bottom-4 left-4">
              <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                SALE
              </span>
            </div>
          )}

          {/* Stock Status */}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <span className="bg-gray-800 text-white px-4 py-2 rounded-lg font-semibold">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-6">
          <div className="mb-3">
            <p className="text-gray-400 text-sm mb-1">{product.brand}</p>
            <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-yellow-500 transition-colors">
              {product.name}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">
              {product.description}
            </p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">{renderStars(product.rating)}</div>
            <span className="text-gray-400 text-sm">
              ({product.reviewCount})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-2xl font-bold text-yellow-500">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-gray-500 line-through ml-2">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-400">
                {product.inStock ? (
                  <span className="text-green-400">In Stock</span>
                ) : (
                  <span className="text-red-400">Out of Stock</span>
                )}
              </div>
            </div>
          </div>

          {/* Sizes */}
          {product.sizes && (
            <div className="mb-4">
              <p className="text-gray-400 text-sm mb-2">Available sizes:</p>
              <div className="flex gap-2">
                {product.sizes.slice(0, 3).map((size, index) => (
                  <span
                    key={index}
                    className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded-full"
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Add to Cart Button */}
          <motion.button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: product.inStock ? 1.02 : 1 }}
            whileTap={{ scale: product.inStock ? 0.98 : 1 }}
          >
            <ShoppingBag className="w-5 h-5" />
            {product.inStock ? 'Add to Cart' : 'Notify When Available'}
          </motion.button>
        </div>
      </Link>
    </motion.div>
  )
}
