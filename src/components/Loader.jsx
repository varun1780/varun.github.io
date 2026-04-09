import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ isVisible }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="space-y-3 text-center">
            <motion.div
              className="mx-auto h-16 w-16 rounded-full border border-accent/50"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'linear' }}
            />
            <motion.p
              className="font-display text-lg tracking-[0.35em] text-platinum/80"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              CULTISH MODE
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
