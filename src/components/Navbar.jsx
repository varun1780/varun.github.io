import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'

const navItems = ['Home', 'Profile', 'Gallery', 'Uploads', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <motion.header
        className="fixed top-0 z-50 w-full"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
      >
        <nav className="mx-auto mt-4 flex w-[min(1280px,92%)] items-center justify-between rounded-full border border-white/10 bg-black/30 px-6 py-3 backdrop-blur-xl">
          <a href="#home" className="font-display text-xl tracking-widest text-platinum">
            VELVET STUDIO
          </a>
          <ul className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="group relative text-sm uppercase tracking-[0.2em] text-platinum/80"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="rounded-full border border-white/20 p-2 text-xl md:hidden"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <FiMenu />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-[#050505]/95 p-8 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button className="self-end p-2 text-3xl" onClick={() => setOpen(false)} aria-label="Close menu">
              <FiX />
            </button>
            <div className="mt-12 flex flex-col gap-8">
              {navItems.map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="font-display text-4xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  onClick={() => setOpen(false)}
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
