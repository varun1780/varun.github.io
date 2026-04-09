import { motion } from 'framer-motion'
import { FaInstagram, FaBehance, FaLinkedinIn } from 'react-icons/fa'

export default function AboutSection({ profileImage }) {
  return (
    <section id="profile" className="section-shell">
      <div className="grid gap-10 rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:grid-cols-2 md:p-12">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <p className="mb-3 text-xs uppercase tracking-[0.32em] text-accent">Profile</p>
          <h2 className="font-display text-4xl md:text-5xl">Varun Ashford</h2>
          <p className="mt-4 text-sm leading-relaxed text-smoke md:text-base">
            Luxury visual designer and motion-first storyteller building emotionally immersive digital experiences inspired by fashion editorials and contemporary cinema.
          </p>
          <div className="mt-7 flex gap-4 text-lg text-platinum/80">
            <a aria-label="Instagram" href="#"><FaInstagram /></a>
            <a aria-label="Behance" href="#"><FaBehance /></a>
            <a aria-label="LinkedIn" href="#"><FaLinkedinIn /></a>
          </div>
        </motion.div>

        <motion.div
          className="mx-auto h-72 w-72 overflow-hidden rounded-full border border-white/20 shadow-luxe md:h-96 md:w-96"
          whileHover={{ rotate: -2, scale: 1.03 }}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <img src={profileImage} alt="Profile" className="h-full w-full object-cover" loading="lazy" />
        </motion.div>
      </div>
    </section>
  )
}
