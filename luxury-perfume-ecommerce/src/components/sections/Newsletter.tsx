'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Mail, Send, Gift, Sparkles, Check } from 'lucide-react'
import { toast } from '@/components/ui/Toaster'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email) {
      toast('Please enter your email address', 'error')
      return
    }

    if (!email.includes('@')) {
      toast('Please enter a valid email address', 'error')
      return
    }

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setIsSubscribed(true)
      setIsLoading(false)
      toast('Welcome to LUXE PARFUM! Check your email for exclusive offers.', 'success')
      setEmail('')
    }, 1500)
  }

  const benefits = [
    {
      icon: <Gift className="w-6 h-6" />,
      title: "Exclusive Offers",
      description: "Get up to 30% off on new launches and limited editions"
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Early Access",
      description: "Be the first to discover new fragrances before anyone else"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Fragrance Tips",
      description: "Expert advice on choosing and wearing luxury perfumes"
    }
  ]

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-yellow-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-yellow-500/3 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto max-w-4xl relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-block p-3 bg-yellow-500/10 rounded-2xl mb-6"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <Mail className="w-8 h-8 text-yellow-500" />
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Stay <span className="gradient-text-gold">Connected</span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Join our exclusive circle and be the first to discover new fragrances, 
            get insider tips, and enjoy special offers just for you.
          </p>
        </motion.div>

        {/* Main Newsletter Card */}
        <motion.div
          className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-sm border border-gray-700 rounded-3xl p-8 md:p-12 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {!isSubscribed ? (
            <>
              {/* Benefits Grid */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    className="text-center p-6 bg-black/30 rounded-2xl border border-gray-800/50 hover:border-yellow-500/30 transition-all duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                  >
                    <div className="text-yellow-500 mb-4 flex justify-center">
                      {benefit.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-400 text-sm">
                      {benefit.description}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Newsletter Form */}
              <motion.form
                onSubmit={handleSubmit}
                className="max-w-md mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <div className="relative mb-6">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full bg-gray-800/50 border border-gray-600 rounded-2xl px-6 py-4 pl-14 text-white placeholder-gray-400 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 focus:outline-none transition-all duration-300"
                    disabled={isLoading}
                  />
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>

                <motion.button
                  type="submit"
                  disabled={isLoading}
                  className="w-full btn-primary flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: isLoading ? 1 : 1.02 }}
                  whileTap={{ scale: isLoading ? 1 : 0.98 }}
                >
                  {isLoading ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full"
                      />
                      Subscribing...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Subscribe Now
                    </>
                  )}
                </motion.button>

                <p className="text-xs text-gray-500 text-center mt-4">
                  By subscribing, you agree to our Privacy Policy and Terms of Service. 
                  Unsubscribe at any time.
                </p>
              </motion.form>
            </>
          ) : (
            /* Success State */
            <motion.div
              className="text-center py-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Check className="w-10 h-10 text-green-500" />
              </motion.div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                Welcome to the LUXE PARFUM Family! 🎉
              </h3>
              
              <p className="text-gray-300 mb-6 max-w-md mx-auto">
                Thank you for subscribing! Check your email for a special welcome offer 
                and be ready to discover exclusive fragrances.
              </p>
              
              <div className="flex items-center justify-center gap-4 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span>30% Welcome Discount</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span>Early Access</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span>Expert Tips</span>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Social Proof */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="flex items-center justify-center gap-8 text-sm text-gray-400 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span>15,000+ subscribers</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
              <span>Weekly fragrance tips</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              <span>Exclusive offers</span>
            </div>
          </div>
          
          <p className="text-xs text-gray-500">
            Join fragrance enthusiasts from around the world
          </p>
        </motion.div>
      </div>
    </section>
  )
}
