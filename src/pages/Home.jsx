import { motion } from 'framer-motion'
import HeroSlider from '../components/home/HeroSlider'
import BestSellers from '../components/home/BestSellers'
import CustomCreations from '../components/home/CustomCreations'
import SweetTreats from '../components/home/SweetTreats'
import WhyChooseUs from '../components/home/WhyChooseUs'
import Testimonials from '../components/home/Testimonials'
import FAQ from '../components/home/FAQ'

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <HeroSlider />
      <BestSellers />
      <CustomCreations />
      <SweetTreats />
      <WhyChooseUs />
      <Testimonials />
      <FAQ />
    </motion.div>
  )
}

export default Home
