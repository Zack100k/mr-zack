import { ShopPage } from '@/components/pages/ShopPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Shop - Premium Luxury Fragrances',
  description: 'Explore our complete collection of luxury perfumes and accessories. Find your signature scent from the finest fragrances in the world.',
  keywords: ['luxury perfume shop', 'designer fragrance', 'premium perfume collection', 'buy luxury perfume online'],
}

export default function Shop() {
  return <ShopPage />
}
