import SectionTitle from '../ui/SectionTitle'
import CakeCard from '../common/CakeCard'
import { cakes } from '../../data/cakes'

const CustomCreations = () => {
  return (
    <section className="py-16 md:py-24 bg-primary-light/30">
      <div className="container-custom">
        <SectionTitle
          title="Custom Creations"
          subtitle="Made just for you, exactly how you imagined"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {cakes.customCreations.map((cake, index) => (
            <CakeCard key={cake.id} cake={cake} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default CustomCreations
