import { motion } from 'framer-motion'
import { useState } from 'react'
import SectionTitle from '../components/ui/SectionTitle'

const galleryImages = [
  { id: 1, src: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=500&q=80', category: 'Wedding' },
  { id: 2, src: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=500&q=80', category: 'Birthday' },
  { id: 3, src: 'https://images.unsplash.com/photo-1602351447937-745cb720612f?w=500&q=80', category: 'Custom' },
  { id: 4, src: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=80', category: 'Wedding' },
  { id: 5, src: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&q=80', category: 'Birthday' },
  { id: 6, src: 'https://images.unsplash.com/photo-1588195538326-c5b1e5b80134?w=500&q=80', category: 'Custom' },
  { id: 7, src: 'https://images.unsplash.com/photo-1426869981800-95ebf51ce900?w=500&q=80', category: 'Holiday' },
  { id: 8, src: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=500&q=80', category: 'Holiday' },
  { id: 9, src: 'https://images.unsplash.com/photo-1519915212116-716a874c9f22?w=500&q=80', category: 'Custom' },
]

const categories = ['All', ...new Set(galleryImages.map(img => img.category))]

const Gallery = () => {
  const [category, setCategory] = useState('All')
  const [selectedImage, setSelectedImage] = useState(null)

  const filteredImages = category === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === category)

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
          title="Our Gallery"
          subtitle="Beautiful cakes we've created for our customers"
        />

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                category === cat
                  ? 'gradient-pink text-white shadow-lg'
                  : 'bg-white text-dark hover:bg-primary-light/50 border border-primary-light'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.03 }}
              className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer group"
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image.src}
                alt={`Gallery ${image.id}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                  {image.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl w-full max-h-[90vh]">
              <img
                src={selectedImage.src}
                alt="Gallery"
                className="w-full h-full object-contain rounded-lg"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 hover:bg-black/70 transition"
              >
                ✕
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

export default Gallery
