import { useMemo, useState } from 'react'
import { categories } from '../data/sampleImages'
import GalleryCard from './GalleryCard'
import GalleryFilter from './GalleryFilter'
import LightboxModal from './LightboxModal'

export default function GallerySection({ images }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedImage, setSelectedImage] = useState(null)

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return images
    return images.filter((img) => img.category === activeCategory)
  }, [activeCategory, images])

  return (
    <section id="gallery" className="section-shell">
      <p className="mb-3 text-xs uppercase tracking-[0.35em] text-accent">Featured Works</p>
      <h2 className="mb-8 font-display text-4xl md:text-6xl">Immersive Gallery</h2>
      <GalleryFilter categories={categories} active={activeCategory} onChange={setActiveCategory} />
      <div className="columns-1 gap-4 space-y-4 md:columns-2 lg:columns-3">
        {filtered.map((image, index) => (
          <div key={image.id} className="break-inside-avoid">
            <GalleryCard image={image} index={index} onClick={() => setSelectedImage(image)} />
          </div>
        ))}
      </div>
      <LightboxModal image={selectedImage} onClose={() => setSelectedImage(null)} />
    </section>
  )
}
