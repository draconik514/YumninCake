import { motion } from 'framer-motion'
import { ShoppingBag } from 'lucide-react'

const CakeCard = ({ cake, index }) => {
  const whatsappNumber = '6281234567890'
  
  const handleOrder = () => {
    const message = `Halo Yumnin Cake! Saya ingin memesan:\n\nNama Kue: ${cake.name}\nHarga: ${cake.price}\n\nMohon info lebih lanjut 🙏`
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="bg-white rounded-2xl card-shadow overflow-hidden group"
    >
      <div className="relative overflow-hidden aspect-square">
        <img
          src={cake.image}
          alt={cake.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        {cake.isBestSeller && (
          <span className="absolute top-3 left-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
            ★ Best Seller
          </span>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
      </div>

      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-display text-lg text-dark group-hover:text-primary-rose transition-colors">
            {cake.name}
          </h3>
          <p className="text-sm text-secondary mt-1 line-clamp-2">
            {cake.description}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-primary-rose">
            {cake.price}
          </span>
          
          <button
            onClick={handleOrder}
            className="gradient-pink text-white px-4 py-2 rounded-full text-sm font-medium hover:shadow-lg transition-all transform hover:scale-105 flex items-center gap-1"
          >
            <ShoppingBag size={16} />
            Order
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default CakeCard
