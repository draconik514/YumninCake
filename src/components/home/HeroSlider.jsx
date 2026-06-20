import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const slides = [
  {
    id: 1,
    title: "Sweet Moments Start Here",
    subtitle: "Delicious handmade cakes for every celebration",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1200&q=80",
    cta: "View Menu"
  },
  {
    id: 2,
    title: "Custom Cakes For You",
    subtitle: "Tell us your dream cake, we'll make it real",
    image: "https://images.unsplash.com/photo-1562440499-64c9a74f0f78?w=1200&q=80",
    cta: "Order Now"
  },
  {
    id: 3,
    title: "Fresh Baked Daily",
    subtitle: "Using only the finest ingredients",
    image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=1200&q=80",
    cta: "Contact Us"
  }
]

const HeroSlider = () => {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length)
  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)

  return (
    <div className="relative h-screen min-h-[600px] overflow-hidden mt-0">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-black/20 z-10" />
          <img
            src={slides[current].image}
            alt={slides[current].title}
            className="w-full h-full object-cover"
          />
          
          <div className="absolute inset-0 z-20 flex items-center">
            <div className="container-custom">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="max-w-2xl text-white"
              >
                <h1 className="text-4xl md:text-6xl font-display mb-4 leading-tight">
                  {slides[current].title}
                </h1>
                <p className="text-lg md:text-xl text-white/90 mb-8">
                  {slides[current].subtitle}
                </p>
                <Link to="/menu">
                  <button className="gradient-pink text-white px-8 py-3 rounded-full text-sm font-medium hover:shadow-2xl transition-all transform hover:scale-105">
                    {slides[current].cta}
                  </button>
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 bg-white/20 backdrop-blur-md text-white p-3 rounded-full hover:bg-white/40 transition-all"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 bg-white/20 backdrop-blur-md text-white p-3 rounded-full hover:bg-white/40 transition-all"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              current === index
                ? 'bg-white w-8'
                : 'bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default HeroSlider
