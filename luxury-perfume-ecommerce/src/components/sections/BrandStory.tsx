'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Award, Users, Globe, Heart } from 'lucide-react'

export default function BrandStory() {
  const stats = [
    {
      icon: <Award className="w-8 h-8" />,
      number: "25+",
      label: "Years of Excellence",
      description: "Crafting luxury fragrances since 1999"
    },
    {
      icon: <Users className="w-8 h-8" />,
      number: "50K+",
      label: "Happy Customers",
      description: "Trusted by fragrance enthusiasts worldwide"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      number: "30+",
      label: "Countries",
      description: "Global presence in luxury markets"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      label: "Premium Quality",
      description: "Only the finest ingredients and craftsmanship"
    }
  ]

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div>
              <motion.h2 
                className="text-4xl md:text-5xl font-heading font-bold text-white mb-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Our <span className="gradient-text-gold">Legacy</span>
              </motion.h2>
              
              <motion.div
                className="space-y-6 text-gray-300 leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <p className="text-lg">
                  For over two decades, LUXE PARFUM has been synonymous with elegance, 
                  sophistication, and uncompromising quality. Our journey began with a 
                  simple vision: to create fragrances that tell stories, evoke emotions, 
                  and become an integral part of one's identity.
                </p>
                
                <p>
                  Each fragrance in our collection is meticulously crafted using the 
                  finest ingredients sourced from around the world. From the sun-kissed 
                  fields of Grasse to the exotic spice markets of the East, we travel 
                  the globe to bring you scents that are both timeless and contemporary.
                </p>
                
                <p>
                  Our master perfumers, with their years of expertise and passion, 
                  create each blend with precision and artistry, ensuring that every 
                  bottle carries the essence of luxury and sophistication that defines 
                  the LUXE PARFUM experience.
                </p>
              </motion.div>
            </div>

            {/* Stats Grid */}
            <motion.div
              className="grid grid-cols-2 gap-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-center p-6 bg-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-lg hover:border-yellow-500/50 transition-all duration-300 hover:bg-gray-800/30"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-yellow-500 mb-3 flex justify-center">
                    {stat.icon}
                  </div>
                  {stat.number && (
                    <div className="text-2xl font-bold text-white mb-1">
                      {stat.number}
                    </div>
                  )}
                  <div className="text-yellow-500 font-semibold mb-2">
                    {stat.label}
                  </div>
                  <p className="text-sm text-gray-400">
                    {stat.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image Section */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80"
                  alt="Luxury perfume craftsmanship"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>

              {/* Floating Elements */}
              <motion.div
                className="absolute -top-8 -left-8 w-32 h-32 bg-yellow-500/10 rounded-full backdrop-blur-sm border border-yellow-500/20"
                animate={{ 
                  y: [0, -20, 0],
                  rotate: [0, 180, 360]
                }}
                transition={{ 
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
              
              <motion.div
                className="absolute -bottom-6 -right-6 w-24 h-24 bg-yellow-500/20 rounded-full backdrop-blur-sm"
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Overlay Content */}
              <motion.div
                className="absolute bottom-8 left-8 right-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <div className="bg-black/60 backdrop-blur-sm p-6 rounded-lg border border-gray-800">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Artisanal Craftsmanship
                  </h3>
                  <p className="text-gray-300 text-sm">
                    Every bottle is hand-crafted with precision and attention to detail, 
                    ensuring the highest quality and exclusivity.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-1/4 right-0 w-px h-32 bg-gradient-to-b from-transparent via-yellow-500 to-transparent opacity-50" />
            <div className="absolute bottom-1/4 left-0 w-px h-32 bg-gradient-to-b from-transparent via-yellow-500 to-transparent opacity-50" />
          </motion.div>
        </div>

        {/* Quote Section */}
        <motion.div
          className="mt-20 text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <blockquote className="text-2xl md:text-3xl font-elegant italic text-gray-300 mb-6">
            "A fragrance is not just a scent, it's a memory, an emotion, 
            a piece of your soul that stays with you forever."
          </blockquote>
          <cite className="text-yellow-500 font-semibold">
            — Master Perfumer, LUXE PARFUM
          </cite>
        </motion.div>
      </div>

      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-500/3 rounded-full blur-2xl" />
    </section>
  )
}
