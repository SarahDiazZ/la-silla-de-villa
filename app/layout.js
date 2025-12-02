/* 
 * Inter - Loading a clean, modern Google Font
 * metadata - SEO info (shows in Google search results)
 * RootLayout - This wraps every page on your site
 */

import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'La Silla de Villa - Authentic Mexican Food Truck',
  description: 'Authentic Mexican cuisine from our family to yours. Find us around town for the best tacos, burritos, and traditional Mexican dishes.',
  keywords: 'Mexican food truck, tacos, burritos, authentic Mexican food, La Silla de Villa, Houston',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}