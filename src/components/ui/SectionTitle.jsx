import { motion } from 'framer-motion'

const SectionTitle = ({ title, subtitle, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`text-center mb-12 ${className}`}
    >
      <h2 className="text-3xl md:text-4xl font-display text-dark mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-secondary max-w-2xl mx-auto">{subtitle}</p>
      )}
      <div className="w-20 h-1 gradient-pink mx-auto mt-4 rounded-full" />
    </motion.div>
  )
}

export default SectionTitle
