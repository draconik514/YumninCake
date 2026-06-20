import SectionTitle from '../ui/SectionTitle'
import CakeCard from '../common/CakeCard'
import { cakes } from '../../data/cakes'

const SweetTreats = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container-custom">
        <SectionTitle
          title="Sweet Treats"
          subtitle="Perfect for gifts or satisfying your sweet tooth"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {cakes.sweetTreats.map((cake, index) => (
            <CakeCard key={cake.id} cake={cake} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default SweetTreats
