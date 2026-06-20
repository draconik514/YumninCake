import { motion } from 'framer-motion'
import { Heart, Award, Clock, Users } from 'lucide-react'
import SectionTitle from '../components/ui/SectionTitle'

const About = () => {
  const stats = [
    { icon: Heart, value: '500+', label: 'Happy Customers' },
    { icon: Award, value: '1000+', label: 'Cakes Made' },
    { icon: Clock, value: '5+', label: 'Years Experience' },
    { icon: Users, value: '50+', label: 'Events Served' },
  ]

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
          title="About Yumnin Cake"
          subtitle="Baking happiness since 2019"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80"
                alt="Yumnin Cake Store"
                className="w-full h-auto"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-display text-dark">
              Every Cake Tells a Story
            </h3>
            <p className="text-secondary leading-relaxed">
              Yumnin Cake was born from a passion for creating beautiful and delicious 
              cakes that bring joy to people's lives. Every cake we make is crafted 
              with love, using only the finest ingredients available.
            </p>
            <p className="text-secondary leading-relaxed">
              Whether it's a birthday, wedding, anniversary, or just because - we 
              believe every celebration deserves a cake that's as special as the 
              moment itself.
            </p>
            <div className="flex gap-4 pt-4">
              <div className="flex-1 bg-primary-light/30 rounded-xl p-4 text-center">
                <p className="text-2xl font-display text-primary-rose">100%</p>
                <p className="text-sm text-secondary">Natural Ingredients</p>
              </div>
              <div className="flex-1 bg-primary-light/30 rounded-xl p-4 text-center">
                <p className="text-2xl font-display text-primary-rose">24/7</p>
                <p className="text-sm text-secondary">Order Support</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 bg-white rounded-2xl card-shadow"
              >
                <div className="w-14 h-14 gradient-pink rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <p className="text-3xl font-display text-dark">{stat.value}</p>
                <p className="text-sm text-secondary">{stat.label}</p>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-16 p-8 md:p-12 bg-gradient-to-br from-primary-light to-cream rounded-2xl">
          <h3 className="text-2xl font-display text-dark text-center mb-6">
            Our Values
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Quality First',
                desc: 'We never compromise on the quality of our ingredients and craftsmanship.'
              },
              {
                title: 'Customer Happiness',
                desc: 'Your satisfaction is our top priority, from order to delivery.'
              },
              {
                title: 'Creativity & Innovation',
                desc: 'We love creating new designs and flavors that surprise and delight.'
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-4"
              >
                <h4 className="font-display text-lg text-dark mb-2">{value.title}</h4>
                <p className="text-secondary text-sm">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default About
