import { motion } from 'framer-motion'

export default function GalleryCard({ image, onClick, index }) {
  return (
    <motion.button
      type="button"
      className="group relative overflow-hidden rounded-2xl border border-white/10 text-left"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ delay: index * 0.05 }}
      onClick={onClick}
      whileHover={{ y: -6 }}
    >
      <img src={image.url} alt={image.title} className="h-80 w-full object-cover transition duration-500 group-hover:scale-110" loading="lazy" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4">
        <p className="font-display text-xl">{image.title}</p>
        <p className="text-xs uppercase tracking-[0.2em] text-accent">{image.category}</p>
      </div>
    </motion.button>
  )
}
