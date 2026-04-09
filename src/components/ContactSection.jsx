import { motion } from 'framer-motion'

export default function ContactSection() {
  return (
    <section id="contact" className="section-shell">
      <div className="glass rounded-3xl p-8 md:p-12">
        <h2 className="font-display text-4xl md:text-5xl">Let's create something rare.</h2>
        <form className="mt-8 grid gap-4 md:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
          <label className="sr-only" htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            className="rounded-xl border border-white/15 bg-black/25 px-4 py-3 outline-none focus:border-accent"
            placeholder="Name"
            aria-label="Name"
            required
          />
          <label className="sr-only" htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            className="rounded-xl border border-white/15 bg-black/25 px-4 py-3 outline-none focus:border-accent"
            placeholder="Email"
            type="email"
            aria-label="Email"
            required
          />
          <label className="sr-only" htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            className="rounded-xl border border-white/15 bg-black/25 px-4 py-3 outline-none focus:border-accent md:col-span-2"
            rows="5"
            placeholder="Message"
            aria-label="Message"
            required
          />
          <motion.button
            type="submit"
            className="w-fit rounded-full bg-platinum px-7 py-3 text-sm font-semibold text-black"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Send Message
          </motion.button>
        </form>
      </div>
    </section>
  )
}
