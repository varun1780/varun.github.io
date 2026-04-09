import { AnimatePresence, motion } from 'framer-motion'
import { FiX } from 'react-icons/fi'

export default function LightboxModal({ image, onClose }) {
  return (
    <AnimatePresence>
      {image && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button className="absolute right-6 top-6 rounded-full border border-white/20 p-2 text-2xl" onClick={onClose} aria-label="Close lightbox">
            <FiX />
          </button>
          <motion.div
            className="max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl border border-white/10"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <img src={image.url} alt={image.title} className="max-h-[75vh] w-full object-cover" />
            <div className="bg-[#111] p-5">
              <p className="font-display text-2xl">{image.title}</p>
              <p className="mt-1 text-sm text-smoke">{image.description}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
