'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Instagram, Heart, MessageCircle, ExternalLink } from 'lucide-react'
import Image from 'next/image'

const instagramPosts = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&q=80",
    likes: 1248,
    comments: 89,
    caption: "Midnight Elixir - where elegance meets mystery ✨ #LuxeParfum #MidnightElixir",
    hashtags: ["#LuxeParfum", "#MidnightElixir", "#LuxuryFragrance", "#PerfumeLover"]
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1588405748879-acb4bf5053a9?w=400&q=80",
    likes: 892,
    comments: 67,
    caption: "Golden Dawn - fresh beginnings in every spray 🌅 #GoldenDawn #FreshFragrance",
    hashtags: ["#GoldenDawn", "#FreshFragrance", "#MorningScent", "#LuxuryLifestyle"]
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1585155770516-4b9f6267df3a?w=400&q=80",
    likes: 1456,
    comments: 123,
    caption: "Obsidian Noir - bold, mysterious, unforgettable 🖤 #ObsidianNoir #DarkFragrance",
    hashtags: ["#ObsidianNoir", "#DarkFragrance", "#BoldScent", "#LuxuryPerfume"]
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=400&q=80",
    likes: 734,
    comments: 56,
    caption: "Crystal Bloom - delicate petals, powerful presence 🌸 #CrystalBloom #FloralFragrance",
    hashtags: ["#CrystalBloom", "#FloralFragrance", "#FeminineScent", "#ElegantPerfume"]
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1565806573422-68c2e2d05bdc?w=400&q=80",
    likes: 2103,
    comments: 178,
    caption: "Velvet Oud - pure luxury in every drop 💎 #VelvetOud #LuxuryOud",
    hashtags: ["#VelvetOud", "#LuxuryOud", "#PremiumFragrance", "#ArtisanalPerfume"]
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1571875255977-5d6aae3b7611?w=400&q=80",
    likes: 967,
    comments: 89,
    caption: "Behind the scenes: crafting perfection 👨‍🔬 #BehindTheScenes #Craftsmanship",
    hashtags: ["#BehindTheScenes", "#Craftsmanship", "#PerfumeMaking", "#ArtOfFragrance"]
  }
]

export default function InstagramFeed() {
  const [hoveredPost, setHoveredPost] = useState<number | null>(null)

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K'
    }
    return num.toString()
  }

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-block p-3 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-2xl mb-6"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <Instagram className="w-8 h-8 text-pink-400" />
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Follow Our <span className="gradient-text-gold">Journey</span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Get an exclusive behind-the-scenes look at our fragrance creation process 
            and join our community of scent enthusiasts.
          </p>

          <motion.a
            href="https://instagram.com/luxeparfum"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:from-pink-600 hover:to-purple-700 transition-all duration-300 hover:scale-105"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Instagram className="w-5 h-5" />
            @luxeparfum
            <ExternalLink className="w-4 h-4" />
          </motion.a>
        </motion.div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {instagramPosts.map((post, index) => (
            <motion.div
              key={post.id}
              className="group relative aspect-square overflow-hidden rounded-2xl bg-gray-800 cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              onHoverStart={() => setHoveredPost(post.id)}
              onHoverEnd={() => setHoveredPost(null)}
              whileHover={{ y: -5 }}
            >
              {/* Image */}
              <Image
                src={post.image}
                alt={`Instagram post ${post.id}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center justify-center gap-6 mb-4">
                    <div className="flex items-center gap-2 text-white">
                      <Heart className="w-6 h-6" />
                      <span className="font-semibold">{formatNumber(post.likes)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white">
                      <MessageCircle className="w-6 h-6" />
                      <span className="font-semibold">{formatNumber(post.comments)}</span>
                    </div>
                  </div>
                  
                  <div className="bg-black/50 backdrop-blur-sm rounded-lg p-4 mx-4">
                    <p className="text-white text-sm font-medium mb-2 line-clamp-2">
                      {post.caption}
                    </p>
                    <div className="flex flex-wrap gap-1 justify-center">
                      {post.hashtags.slice(0, 3).map((hashtag, i) => (
                        <span
                          key={i}
                          className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded-full"
                        >
                          {hashtag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Instagram Icon */}
              <div className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Instagram className="w-4 h-4 text-white" />
              </div>

              {/* Gradient Border on Hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
                   style={{ 
                     background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
                     padding: '2px'
                   }}>
                <div className="w-full h-full bg-black rounded-2xl" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="bg-gradient-to-r from-gray-900/80 to-gray-800/80 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Share Your LUXE PARFUM Moments
            </h3>
            <p className="text-gray-300 mb-6">
              Tag us @luxeparfum and use #LuxeParfumMoment for a chance to be featured 
              on our page and win exclusive prizes!
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-4">
              <motion.a
                href="https://instagram.com/luxeparfum"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Follow Us
              </motion.a>
              
              <motion.button
                className="btn-ghost"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Share Your Story
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {[
            { number: "45K+", label: "Followers" },
            { number: "500+", label: "Posts" },
            { number: "25K+", label: "Likes per month" },
            { number: "98%", label: "Engagement rate" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
            >
              <div className="text-2xl md:text-3xl font-bold text-yellow-500 mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
