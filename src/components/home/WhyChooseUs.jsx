import { motion } from 'framer-motion'
import { Heart, Award, Clock, Cake } from 'lucide-react'

const reasons = [
  {
    icon: Heart,
    title: "Made with Love",
    description: "Every cake is baked with passion and care"
  },
  {
    icon: Award,
    title: "Premium Quality",
    description: "Using only the finest ingredients"
  },
  {
    icon: Clock,
    title: "Fresh Daily",
    description: "Baked fresh every morning"
  },
  {
    icon: Cake,
    title: "Custom Designs",
    description: "Your vision brought to life"
  }
]

const WhyChooseUs = () => {
  return (
    <section className="py-16 md:py-24 bg-dark text-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display mb-3">Why Choose Us</h2>
          <div className="w-20 h-1 gradient-pink mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="w-20 h-20 gradient-pink rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-display text-white mb-2">
                  {reason.title}
                </h3>
                <p className="text-white/70 text-sm">
                  {reason.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
