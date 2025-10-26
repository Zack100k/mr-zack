'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'
import Image from 'next/image'

const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    location: "Beverly Hills, CA",
    rating: 5,
    text: "Absolutely in love with Midnight Elixir! The scent is sophisticated and long-lasting. I get compliments everywhere I go. LUXE PARFUM has become my signature fragrance brand.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    product: "Midnight Elixir",
    verified: true
  },
  {
    id: 2,
    name: "James Rodriguez",
    location: "New York, NY",
    rating: 5,
    text: "The quality and craftsmanship are exceptional. Golden Dawn has the perfect balance of fresh and warm notes. It's become my daily signature scent.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
    product: "Golden Dawn",
    verified: true
  },
  {
    id: 3,
    name: "Emma Thompson",
    location: "London, UK",
    rating: 5,
    text: "Crystal Bloom is pure elegance in a bottle. The floral notes are delicate yet captivating. I've been using LUXE PARFUM for years and they never disappoint.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma",
    product: "Crystal Bloom",
    verified: true
  },
  {
    id: 4,
    name: "Michael Chen",
    location: "Tokyo, Japan",
    rating: 5,
    text: "Obsidian Noir is incredibly sophisticated and unique. The leather and oud blend is perfection. This is luxury at its finest.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    product: "Obsidian Noir",
    verified: true
  },
  {
    id: 5,
    name: "Isabella Garcia",
    location: "Paris, France",
    rating: 5,
    text: "Velvet Oud is a masterpiece! The richness and complexity of the scent is unmatched. Every bottle feels like a work of art.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Isabella",
    product: "Velvet Oud",
    verified: true
  }
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  // Auto-play functionality
  React.useEffect(() => {
    if (!isAutoPlay) return

    const interval = setInterval(() => {
      nextTestimonial()
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlay])

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${
          i < rating ? 'text-yellow-500 fill-current' : 'text-gray-400'
        }`}
      />
    ))
  }

  return (
    <section className="py-20 px-6 bg-gray-900/30">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            What Our <span className="gradient-text-gold">Clients</span> Say
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover why thousands of customers trust LUXE PARFUM for their luxury fragrance needs.
          </p>
        </motion.div>

        {/* Main Testimonial Card */}
        <motion.div
          className="relative mb-12"
          onHoverStart={() => setIsAutoPlay(false)}
          onHoverEnd={() => setIsAutoPlay(true)}
        >
          <div className="relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 md:p-12 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-8 left-8">
                <Quote className="w-24 h-24 text-yellow-500" />
              </div>
              <div className="absolute bottom-8 right-8 rotate-180">
                <Quote className="w-16 h-16 text-yellow-500" />
              </div>
            </div>

            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="relative z-10"
            >
              <div className="grid md:grid-cols-3 gap-8 items-center">
                {/* Customer Info */}
                <div className="text-center md:text-left">
                  <motion.div
                    className="relative w-24 h-24 mx-auto md:mx-0 mb-4"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Image
                      src={testimonials[currentIndex].image}
                      alt={testimonials[currentIndex].name}
                      fill
                      className="rounded-full border-2 border-yellow-500/50"
                    />
                    {testimonials[currentIndex].verified && (
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </motion.div>
                  
                  <h3 className="text-xl font-semibold text-white mb-1">
                    {testimonials[currentIndex].name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-3">
                    {testimonials[currentIndex].location}
                  </p>
                  
                  <div className="flex justify-center md:justify-start mb-4">
                    {renderStars(testimonials[currentIndex].rating)}
                  </div>
                  
                  <div className="bg-yellow-500/10 text-yellow-500 px-3 py-1 rounded-full text-xs font-medium inline-block">
                    Verified Purchase: {testimonials[currentIndex].product}
                  </div>
                </div>

                {/* Testimonial Text */}
                <div className="md:col-span-2">
                  <blockquote className="text-lg md:text-xl text-gray-300 leading-relaxed font-elegant italic mb-6">
                    "{testimonials[currentIndex].text}"
                  </blockquote>
                  
                  <div className="flex items-center gap-4">
                    <div className="h-px bg-gradient-to-r from-yellow-500 to-transparent flex-1" />
                    <span className="text-yellow-500 text-sm font-medium">
                      Luxury Fragrance Review
                    </span>
                    <div className="h-px bg-gradient-to-l from-yellow-500 to-transparent flex-1" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Navigation */}
          <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex justify-between pointer-events-none">
            <button
              onClick={prevTestimonial}
              className="pointer-events-auto p-3 bg-black/50 backdrop-blur-sm hover:bg-black/70 rounded-full transition-all duration-300 hover:scale-110 hover:text-yellow-500 border border-gray-700 hover:border-yellow-500/50"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextTestimonial}
              className="pointer-events-auto p-3 bg-black/50 backdrop-blur-sm hover:bg-black/70 rounded-full transition-all duration-300 hover:scale-110 hover:text-yellow-500 border border-gray-700 hover:border-yellow-500/50"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* Testimonial Thumbnails */}
        <motion.div
          className="flex justify-center gap-4 mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.id}
              onClick={() => setCurrentIndex(index)}
              className={`relative w-12 h-12 rounded-full overflow-hidden border-2 transition-all duration-300 ${
                index === currentIndex 
                  ? 'border-yellow-500 scale-110' 
                  : 'border-gray-600 hover:border-gray-500'
              }`}
            >
              <Image
                src={testimonial.image}
                alt={testimonial.name}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          className="relative h-1 bg-gray-800 rounded-full overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: `${((currentIndex + 1) / testimonials.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <p className="text-gray-300 mb-6">
            Join thousands of satisfied customers who have made LUXE PARFUM their signature scent.
          </p>
          <button className="btn-primary">
            Discover Your Signature Scent
          </button>
        </motion.div>
      </div>
    </section>
  )
}
