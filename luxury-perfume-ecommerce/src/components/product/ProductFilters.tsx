'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { X, Star } from 'lucide-react'
import { mockProducts } from '@/data/products'

interface ProductFiltersProps {
  filters: {
    category: string
    subcategory: string
    priceRange: [number, number]
    brands: string[]
    rating: number
    inStock: boolean
  }
  onFilterChange: (filters: any) => void
  productCount: number
}

export default function ProductFilters({ filters, onFilterChange, productCount }: ProductFiltersProps) {
  const [priceRange, setPriceRange] = useState(filters.priceRange)

  // Get unique values for filter options
  const categories = ['all', ...new Set(mockProducts.map(p => p.category))]
  const subcategories = ['all', ...new Set(mockProducts.map(p => p.subcategory).filter(Boolean))]
  const brands = [...new Set(mockProducts.map(p => p.brand))]
  const maxPrice = Math.max(...mockProducts.map(p => p.price))

  const handleCategoryChange = (category: string) => {
    onFilterChange({ ...filters, category })
  }

  const handleSubcategoryChange = (subcategory: string) => {
    onFilterChange({ ...filters, subcategory })
  }

  const handleBrandChange = (brand: string, checked: boolean) => {
    const newBrands = checked
      ? [...filters.brands, brand]
      : filters.brands.filter(b => b !== brand)
    onFilterChange({ ...filters, brands: newBrands })
  }

  const handlePriceChange = (newRange: [number, number]) => {
    setPriceRange(newRange)
    onFilterChange({ ...filters, priceRange: newRange })
  }

  const handleRatingChange = (rating: number) => {
    onFilterChange({ ...filters, rating })
  }

  const handleStockChange = (inStock: boolean) => {
    onFilterChange({ ...filters, inStock })
  }

  const clearAllFilters = () => {
    const clearedFilters = {
      category: 'all',
      subcategory: 'all',
      priceRange: [0, maxPrice] as [number, number],
      brands: [],
      rating: 0,
      inStock: false,
    }
    setPriceRange(clearedFilters.priceRange)
    onFilterChange(clearedFilters)
  }

  const hasActiveFilters = 
    filters.category !== 'all' ||
    filters.subcategory !== 'all' ||
    filters.priceRange[0] !== 0 ||
    filters.priceRange[1] !== maxPrice ||
    filters.brands.length > 0 ||
    filters.rating > 0 ||
    filters.inStock

  return (
    <motion.div
      className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 h-fit sticky top-24"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-white">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="text-yellow-500 hover:text-yellow-400 text-sm font-medium transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="space-y-6">
        {/* Results Count */}
        <div className="text-sm text-gray-400">
          {productCount} product{productCount !== 1 ? 's' : ''} found
        </div>

        {/* Category Filter */}
        <div>
          <h4 className="text-white font-medium mb-3">Category</h4>
          <div className="space-y-2">
            {categories.map(category => (
              <label key={category} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  checked={filters.category === category}
                  onChange={() => handleCategoryChange(category)}
                  className="sr-only"
                />
                <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
                  filters.category === category 
                    ? 'border-yellow-500 bg-yellow-500' 
                    : 'border-gray-400'
                }`}>
                  {filters.category === category && (
                    <div className="w-2 h-2 rounded-full bg-black mx-auto mt-1" />
                  )}
                </div>
                <span className="text-gray-300 capitalize">
                  {category === 'all' ? 'All Categories' : category}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Subcategory Filter */}
        <div>
          <h4 className="text-white font-medium mb-3">For</h4>
          <div className="space-y-2">
            {subcategories.map(subcategory => (
              <label key={subcategory} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="subcategory"
                  checked={filters.subcategory === subcategory}
                  onChange={() => handleSubcategoryChange(subcategory)}
                  className="sr-only"
                />
                <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
                  filters.subcategory === subcategory 
                    ? 'border-yellow-500 bg-yellow-500' 
                    : 'border-gray-400'
                }`}>
                  {filters.subcategory === subcategory && (
                    <div className="w-2 h-2 rounded-full bg-black mx-auto mt-1" />
                  )}
                </div>
                <span className="text-gray-300 capitalize">
                  {subcategory === 'all' ? 'Everyone' : subcategory}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <h4 className="text-white font-medium mb-3">Price Range</h4>
          <div className="space-y-4">
            <div className="px-4 py-2 bg-gray-800 rounded-lg">
              <div className="flex justify-between text-sm text-gray-300">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}</span>
              </div>
            </div>
            <input
              type="range"
              min="0"
              max={maxPrice}
              value={priceRange[1]}
              onChange={(e) => handlePriceChange([priceRange[0], parseInt(e.target.value)])}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none slider"
              style={{
                background: `linear-gradient(to right, #374151 0%, #374151 ${(priceRange[1] / maxPrice) * 100}%, #D4AF37 ${(priceRange[1] / maxPrice) * 100}%, #D4AF37 100%)`
              }}
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                placeholder="Min"
                value={priceRange[0]}
                onChange={(e) => handlePriceChange([parseInt(e.target.value) || 0, priceRange[1]])}
                className="form-input text-sm py-2"
              />
              <input
                type="number"
                placeholder="Max"
                value={priceRange[1]}
                onChange={(e) => handlePriceChange([priceRange[0], parseInt(e.target.value) || maxPrice])}
                className="form-input text-sm py-2"
              />
            </div>
          </div>
        </div>

        {/* Brand Filter */}
        <div>
          <h4 className="text-white font-medium mb-3">Brand</h4>
          <div className="space-y-2">
            {brands.map(brand => (
              <label key={brand} className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.brands.includes(brand)}
                  onChange={(e) => handleBrandChange(brand, e.target.checked)}
                  className="sr-only"
                />
                <div className={`w-4 h-4 rounded border-2 mr-3 flex items-center justify-center ${
                  filters.brands.includes(brand) 
                    ? 'border-yellow-500 bg-yellow-500' 
                    : 'border-gray-400'
                }`}>
                  {filters.brands.includes(brand) && (
                    <X className="w-2 h-2 text-black rotate-45" />
                  )}
                </div>
                <span className="text-gray-300">{brand}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Rating Filter */}
        <div>
          <h4 className="text-white font-medium mb-3">Minimum Rating</h4>
          <div className="space-y-2">
            {[4, 3, 2, 1].map(rating => (
              <label key={rating} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="rating"
                  checked={filters.rating === rating}
                  onChange={() => handleRatingChange(rating)}
                  className="sr-only"
                />
                <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
                  filters.rating === rating 
                    ? 'border-yellow-500 bg-yellow-500' 
                    : 'border-gray-400'
                }`}>
                  {filters.rating === rating && (
                    <div className="w-2 h-2 rounded-full bg-black mx-auto mt-1" />
                  )}
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < rating ? 'text-yellow-500 fill-current' : 'text-gray-400'
                      }`}
                    />
                  ))}
                  <span className="text-gray-300 text-sm ml-2">& up</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Stock Filter */}
        <div>
          <h4 className="text-white font-medium mb-3">Availability</h4>
          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={filters.inStock}
              onChange={(e) => handleStockChange(e.target.checked)}
              className="sr-only"
            />
            <div className={`w-4 h-4 rounded border-2 mr-3 flex items-center justify-center ${
              filters.inStock 
                ? 'border-yellow-500 bg-yellow-500' 
                : 'border-gray-400'
            }`}>
              {filters.inStock && (
                <div className="w-2 h-2 bg-black rounded-sm" />
              )}
            </div>
            <span className="text-gray-300">In Stock Only</span>
          </label>
        </div>

        {/* Active Filters */}
        {hasActiveFilters && (
          <div>
            <h4 className="text-white font-medium mb-3">Active Filters</h4>
            <div className="flex flex-wrap gap-2">
              {filters.category !== 'all' && (
                <span className="bg-yellow-500/20 text-yellow-500 px-2 py-1 rounded-full text-xs flex items-center gap-1">
                  {filters.category}
                  <button onClick={() => handleCategoryChange('all')}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {filters.subcategory !== 'all' && (
                <span className="bg-yellow-500/20 text-yellow-500 px-2 py-1 rounded-full text-xs flex items-center gap-1">
                  {filters.subcategory}
                  <button onClick={() => handleSubcategoryChange('all')}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {filters.brands.map(brand => (
                <span key={brand} className="bg-yellow-500/20 text-yellow-500 px-2 py-1 rounded-full text-xs flex items-center gap-1">
                  {brand}
                  <button onClick={() => handleBrandChange(brand, false)}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              {filters.rating > 0 && (
                <span className="bg-yellow-500/20 text-yellow-500 px-2 py-1 rounded-full text-xs flex items-center gap-1">
                  {filters.rating}+ stars
                  <button onClick={() => handleRatingChange(0)}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {filters.inStock && (
                <span className="bg-yellow-500/20 text-yellow-500 px-2 py-1 rounded-full text-xs flex items-center gap-1">
                  In Stock
                  <button onClick={() => handleStockChange(false)}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          background: #D4AF37;
          border-radius: 50%;
          cursor: pointer;
        }
        
        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          background: #D4AF37;
          border-radius: 50%;
          cursor: pointer;
          border: none;
        }
      `}</style>
    </motion.div>
  )
}
