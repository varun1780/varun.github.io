import { motion } from 'framer-motion'

export default function HeroSection() {
  return (
    <section id="home" className="noise relative min-h-screen overflow-hidden pt-28">
      <motion.div
        className="absolute -left-20 top-24 h-56 w-56 rounded-full bg-accent/20 blur-3xl"
        animate={{ x: [0, 40, -10, 0], y: [0, -10, 20, 0] }}
        transition={{ repeat: Infinity, duration: 12 }}
      />
      <motion.div
        className="absolute right-0 top-0 h-80 w-80 rounded-full bg-purple-300/10 blur-[130px]"
        animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 14 }}
      />
      <div className="section-shell grid min-h-[85vh] items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <motion.p
            className="mb-4 text-xs uppercase tracking-[0.35em] text-accent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Dark Editorial Portfolio
          </motion.p>
          <motion.h1
            className="font-display text-5xl leading-none text-platinum md:text-7xl lg:text-8xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Crafted in
            <span className="block text-accent">Midnight Motion</span>
          </motion.h1>
          <motion.p
            className="mt-6 max-w-xl text-sm text-smoke md:text-base"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            Cinematic visual storytelling with immersive interactions, elevated typography, and smooth, tactile motion.
          </motion.p>
          <motion.div className="mt-10 flex flex-wrap gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            <a href="#gallery" className="rounded-full bg-platinum px-6 py-3 text-sm font-semibold text-black transition hover:scale-105">
              Explore Gallery
            </a>
            <a href="#uploads" className="rounded-full border border-white/30 px-6 py-3 text-sm transition hover:border-accent hover:text-accent">
              Upload Photos
            </a>
          </motion.div>
        </div>

        <motion.div
          className="relative h-[420px] overflow-hidden rounded-[2.5rem] border border-white/10 shadow-luxe"
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ rotate: 0.6, scale: 1.02 }}
        >
          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80"
            alt="Editorial hero"
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </motion.div>
      </div>
    </section>
  )
}
