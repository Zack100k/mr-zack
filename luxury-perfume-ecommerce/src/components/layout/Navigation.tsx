'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Search, ShoppingBag, User, Heart } from 'lucide-react'
import { useCart } from '@/lib/context/CartContext'
import { useAuth } from '@/lib/context/AuthContext'
import CartDrawer from './CartDrawer'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/collections', label: 'Collections' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const pathname = usePathname()
  const { itemCount, toggleCart } = useCart()
  const { user } = useAuth()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  const toggleMobileMenu = () => {
    setIsOpen(!isOpen)
  }

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-black/90 backdrop-blur-md border-b border-gray-800/50' 
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <motion.div
                className="font-heading text-2xl font-bold gradient-text-gold"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                LUXE PARFUM
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative font-medium transition-colors duration-300 hover:text-yellow-500 ${
                    pathname === link.href 
                      ? 'text-yellow-500' 
                      : 'text-white'
                  }`}
                >
                  {link.label}
                  {pathname === link.href && (
                    <motion.div
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-yellow-500"
                      layoutId="activeLink"
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={() => setShowSearch(!showSearch)}
                className="p-2 text-white hover:text-yellow-500 transition-colors duration-300"
              >
                <Search className="w-5 h-5" />
              </button>

              {user ? (
                <Link
                  href="/account"
                  className="p-2 text-white hover:text-yellow-500 transition-colors duration-300"
                >
                  <User className="w-5 h-5" />
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="p-2 text-white hover:text-yellow-500 transition-colors duration-300"
                >
                  <User className="w-5 h-5" />
                </Link>
              )}

              <Link
                href="/wishlist"
                className="p-2 text-white hover:text-yellow-500 transition-colors duration-300"
              >
                <Heart className="w-5 h-5" />
              </Link>

              <button
                onClick={toggleCart}
                className="relative p-2 text-white hover:text-yellow-500 transition-colors duration-300"
              >
                <ShoppingBag className="w-5 h-5" />
                <AnimatePresence>
                  {itemCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-1 -right-1 bg-yellow-500 text-black text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold"
                    >
                      {itemCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 text-white hover:text-yellow-500 transition-colors duration-300"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Search Bar */}
          <AnimatePresence>
            {showSearch && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-4 overflow-hidden"
              >
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search for luxury perfumes..."
                    className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 pl-10 text-white placeholder-gray-400 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 focus:outline-none transition-all duration-300"
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-black/95 backdrop-blur-md border-t border-gray-800/50"
            >
              <div className="container mx-auto px-6 py-6">
                <div className="flex flex-col space-y-4">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.href}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        href={link.href}
                        className={`block py-2 text-lg font-medium transition-colors duration-300 hover:text-yellow-500 ${
                          pathname === link.href 
                            ? 'text-yellow-500' 
                            : 'text-white'
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                  
                  <div className="border-t border-gray-800 pt-4 mt-4">
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => setShowSearch(!showSearch)}
                        className="p-2 text-white hover:text-yellow-500 transition-colors duration-300"
                      >
                        <Search className="w-5 h-5" />
                      </button>
                      
                      {user ? (
                        <Link
                          href="/account"
                          className="p-2 text-white hover:text-yellow-500 transition-colors duration-300"
                        >
                          <User className="w-5 h-5" />
                        </Link>
                      ) : (
                        <Link
                          href="/login"
                          className="p-2 text-white hover:text-yellow-500 transition-colors duration-300"
                        >
                          <User className="w-5 h-5" />
                        </Link>
                      )}
                      
                      <Link
                        href="/wishlist"
                        className="p-2 text-white hover:text-yellow-500 transition-colors duration-300"
                      >
                        <Heart className="w-5 h-5" />
                      </Link>
                      
                      <button
                        onClick={toggleCart}
                        className="relative p-2 text-white hover:text-yellow-500 transition-colors duration-300"
                      >
                        <ShoppingBag className="w-5 h-5" />
                        {itemCount > 0 && (
                          <span className="absolute -top-1 -right-1 bg-yellow-500 text-black text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                            {itemCount}
                          </span>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <CartDrawer />
    </>
  )
}
