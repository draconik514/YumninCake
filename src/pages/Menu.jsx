import { motion } from 'framer-motion'
import { useState } from 'react'
import CakeCard from '../components/common/CakeCard'
import SectionTitle from '../components/ui/SectionTitle'
import { cakes } from '../data/cakes'

const categories = ['All', 'Best Sellers', 'Custom Creations', 'Sweet Treats']

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  
  const allCakes = [
    ...cakes.bestSellers,
    ...cakes.customCreations,
    ...cakes.sweetTreats
  ]

  const filteredCakes = activeCategory === 'All' 
    ? allCakes 
    : allCakes.filter(cake => {
        if (activeCategory === 'Best Sellers') return cakes.bestSellers.includes(cake)
        if (activeCategory === 'Custom Creations') return cakes.customCreations.includes(cake)
        if (activeCategory === 'Sweet Treats') return cakes.sweetTreats.includes(cake)
        return true
      })

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-24 pb-16"
    >
      <div className="container-custom">
        <SectionTitle
          title="Our Menu"
          subtitle="Find your perfect cake for any occasion"
        />

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? 'gradient-pink text-white shadow-lg'
                  : 'bg-white text-dark hover:bg-primary-light/50 border border-primary-light'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredCakes.map((cake, index) => (
            <CakeCard key={cake.id} cake={cake} index={index} />
          ))}
        </div>

        {filteredCakes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-secondary">No cakes found in this category</p>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default Menu
