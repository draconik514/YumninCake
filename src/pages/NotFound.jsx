import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Cake, Home } from 'lucide-react'

const NotFound = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-[80vh] flex items-center justify-center"
    >
      <div className="text-center">
        <div className="w-32 h-32 gradient-pink rounded-full flex items-center justify-center mx-auto mb-6 animate-float">
          <Cake className="w-16 h-16 text-white" />
        </div>
        <h1 className="text-6xl font-display text-dark mb-4">404</h1>
        <h2 className="text-2xl font-display text-dark mb-2">Page Not Found</h2>
        <p className="text-secondary mb-8">
          Oops! The page you're looking for doesn't exist.
        </p>
        <Link to="/">
          <button className="gradient-pink text-white px-8 py-3 rounded-full font-medium hover:shadow-lg transition-all inline-flex items-center gap-2">
            <Home size={20} />
            Back to Home
          </button>
        </Link>
      </div>
    </motion.div>
  )
}

export default NotFound
