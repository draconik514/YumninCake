import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

const CategoryCard = ({ category, index }) => {
  const { id, name, icon: Icon, image, count, description, color } = category

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: (index || 0) * 0.08 }}
      whileHover={{ y: -6 }}
      className="group"
    >
      <Link to={`/menu?category=${id}`} className="block">
        <div className={`bg-white rounded-2xl card-shadow overflow-hidden transition-all duration-300 ${color || ''}`}>
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            
            {/* Icon overlay */}
            {Icon && (
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2.5 rounded-full shadow-lg">
                <Icon size={20} className="text-primary-rose" />
              </div>
            )}
            
            {/* Count badge */}
            {count && (
              <div className="absolute bottom-3 right-3 bg-black/50 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full">
                {count} products
              </div>
            )}
            
            {/* Title overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-white font-display text-xl group-hover:text-primary-light transition-colors">
                {name}
              </h3>
              {description && (
                <p className="text-white/80 text-sm mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  {description}
                </p>
              )}
            </div>
          </div>
          
          {/* Bottom section */}
          <div className="p-4 flex items-center justify-between bg-white">
            <span className="text-sm text-secondary group-hover:text-primary-rose transition-colors">
              Explore
            </span>
            <motion.div
              initial={{ x: 0 }}
              whileHover={{ x: 4 }}
              className="text-primary-rose"
            >
              <ChevronRight size={20} />
            </motion.div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default CategoryCard

// ============ ALTERNATIVE: Compact Version ============

export const CategoryCardCompact = ({ category, index }) => {
  const { name, icon: Icon, count } = category

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: (index || 0) * 0.05 }}
      whileHover={{ scale: 1.05 }}
      className="group"
    >
      <Link to={`/menu?category=${name.toLowerCase()}`} className="block">
        <div className="bg-white rounded-2xl card-shadow p-6 text-center transition-all duration-300 hover:shadow-xl">
          <div className="w-16 h-16 gradient-pink rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
            {Icon && <Icon size={28} className="text-white" />}
          </div>
          <h4 className="font-display text-dark group-hover:text-primary-rose transition-colors">
            {name}
          </h4>
          {count !== undefined && (
            <p className="text-sm text-secondary mt-1">{count} items</p>
          )}
        </div>
      </Link>
    </motion.div>
  )
}