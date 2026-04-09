import { motion } from 'framer-motion'

export default function GalleryFilter({ categories, active, onChange }) {
  return (
    <div className="mb-8 flex flex-wrap gap-2">
      {categories.map((cat) => (
        <motion.button
          key={cat}
          type="button"
          className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.2em] transition ${
            active === cat ? 'border-accent bg-accent/10 text-accent' : 'border-white/20 text-platinum/80'
          }`}
          onClick={() => onChange(cat)}
          whileTap={{ scale: 0.96 }}
        >
          {cat}
        </motion.button>
      ))}
    </div>
  )
}
