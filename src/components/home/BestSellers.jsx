import { Link } from 'react-router-dom'
import SectionTitle from '../ui/SectionTitle'
import CakeCard from '../common/CakeCard'
import { cakes } from '../../data/cakes'
import { ArrowRight } from 'lucide-react'

const BestSellers = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container-custom">
        <SectionTitle
          title="Our Bestsellers"
          subtitle="Customer favorites that never disappoint"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {cakes.bestSellers.map((cake, index) => (
            <CakeCard key={cake.id} cake={cake} index={index} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/menu">
            <button className="gradient-pink text-white px-8 py-3 rounded-full text-sm font-medium hover:shadow-2xl transition-all transform hover:scale-105 inline-flex items-center gap-2">
              See All Menu <ArrowRight size={20} />
            </button>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default BestSellers
