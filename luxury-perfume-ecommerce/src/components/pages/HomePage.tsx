'use client'

import { motion } from 'framer-motion'
import Hero from '@/components/sections/Hero'
import FeaturedProducts from '@/components/sections/FeaturedProducts'
import BrandStory from '@/components/sections/BrandStory'
import Testimonials from '@/components/sections/Testimonials'
import Newsletter from '@/components/sections/Newsletter'
import InstagramFeed from '@/components/sections/InstagramFeed'

export function HomePage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
    >
      <Hero />
      <FeaturedProducts />
      <BrandStory />
      <Testimonials />
      <Newsletter />
      <InstagramFeed />
    </motion.main>
  )
}
