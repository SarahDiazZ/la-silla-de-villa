/*
 * Full-screen hero section with gradient background
 * Subtle diamond pattern overlay
 * Three call-to-action buttons (Menu, Location, Call)
 * Animated scroll indicator at bottom
 * Responsive text sizing (text-5xl md:text-7xl = smaller on mobile, larger on desktop)
 */

export default function Hero() {
    return (
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-villa-red to-villa-orange">
        {/* Background pattern overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l30 30-30 30L0 30z' fill='%23ffffff' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }} />
        </div>
  
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-lg">
            La Silla de Villa
          </h1>
          <p className="text-xl md:text-2xl text-villa-cream mb-8">
            Authentic Mexican Cuisine on Wheels
          </p>
          <p className="text-lg md:text-xl text-white mb-12 max-w-2xl mx-auto">
            From our family recipes to your table. Experience the bold flavors and traditions of Mexico.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#menu" 
              className="bg-white text-villa-red px-8 py-4 rounded-full font-bold text-lg hover:bg-villa-cream transition-colors shadow-lg"
            >
              View Menu
            </a>
            <a 
              href="#location" 
              className="bg-villa-green text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-600 transition-colors shadow-lg"
            >
              Find Us Today
            </a>
            <a 
              href="tel:+15555555555" 
              className="bg-villa-yellow text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 transition-colors shadow-lg"
            >
              Call to Order
            </a>
          </div>
        </div>
  
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>
    )
  }