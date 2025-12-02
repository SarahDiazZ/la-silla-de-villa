'use client'

import { useState } from 'react'

export default function Menu({ menuItems = [] }) {
  const [selectedCategory, setSelectedCategory] = useState('all')

  // Get unique categories from menu items
  const categories = ['all', ...new Set(menuItems.map(item => item.category))]
  
  // Filter items based on selected category
  const filteredItems = selectedCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory)

  return (
    <section id="menu" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nuestro Menú
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Traditional recipes passed down through generations
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold capitalize transition-colors ${
                selectedCategory === category
                  ? 'bg-villa-red text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map(item => (
            <div 
              key={item.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              {/* Image placeholder - we'll add real images later */}
              {item.imageUrl && (
                <div className="relative h-48 w-full bg-gray-200">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-900">
                    {item.name}
                  </h3>
                  <span className="text-xl font-bold text-villa-red">
                    ${item.price.toFixed(2)}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-4">
                  {item.description}
                </p>

                {/* Tags (vegetarian, spicy, etc.) */}
                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map(tag => (
                      <span 
                        key={tag}
                        className="px-3 py-1 bg-villa-cream text-villa-terracotta text-sm rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Spice level indicator */}
                {item.spiceLevel > 0 && (
                  <div className="flex gap-1 mt-3">
                    {[...Array(item.spiceLevel)].map((_, i) => (
                      <span key={i} className="text-villa-red">🌶️</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">
              No items found in this category. Check back soon!
            </p>
          </div>
        )}

        {/* Call to Order Button */}
        <div className="text-center mt-12">
          <a 
            href="tel:+15555555555"
            className="inline-block bg-villa-green text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-600 transition-colors shadow-lg"
          >
            Call to Order: (555) 555-5555
          </a>
        </div>
      </div>
    </section>
  )
}