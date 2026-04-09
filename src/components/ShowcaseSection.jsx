import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const panels = [
  {
    title: 'Chapter I · Shadow & Silk',
    text: 'A sequence balancing softness and tension.',
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1500&q=80',
  },
  {
    title: 'Chapter II · Urban Hymn',
    text: 'Monolithic architecture and emotive stillness.',
    image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?auto=format&fit=crop&w=1500&q=80',
  },
]

export default function ShowcaseSection() {
  const cardsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((el, i) => {
        if (!el) return

        gsap.fromTo(
          el,
          { y: 90, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            delay: i * 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 80%',
              once: true,
            },
          },
        )
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="section-shell" id="showcase">
      <h2 className="mb-10 font-display text-4xl md:text-6xl">Cinematic Showcase</h2>
      <div className="space-y-8">
        {panels.map((panel, i) => (
          <motion.article
            key={panel.title}
            ref={(el) => (cardsRef.current[i] = el)}
            className="relative overflow-hidden rounded-3xl border border-white/10"
            whileHover={{ scale: 1.01 }}
          >
            <img src={panel.image} alt={panel.title} className="h-[28rem] w-full object-cover md:h-[34rem]" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent p-8 md:p-12">
              <p className="font-display text-3xl md:text-5xl">{panel.title}</p>
              <p className="mt-3 max-w-xl text-sm text-smoke md:text-base">{panel.text}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
