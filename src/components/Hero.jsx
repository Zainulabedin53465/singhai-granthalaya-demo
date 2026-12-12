import { motion } from 'framer-motion'
import { Star, Navigation, Phone } from 'lucide-react'
import { SafeImage, getStatus } from './ui'
import { business, hours, images, telLink, mapsLink } from '../data/siteData'

export default function Hero() {
  const { isOpen } = getStatus(hours)
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-36">
      <div className="wrap grid items-center gap-12 pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:pb-28">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold ${isOpen ? 'border-forest/30 bg-forest/10 text-forest' : 'border-clay/30 bg-clay/10 text-clay'}`}
          >
            <span className={`h-2 w-2 rounded-full ${isOpen ? 'animate-pulse bg-forest' : 'bg-clay'}`} />
            {isOpen ? 'Open now' : 'Closed right now'}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-serif text-5xl font-bold leading-[1.05] sm:text-7xl"
          >
            Where every page <span className="italic text-clay">finds</span> its reader.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-ink/70"
          >
            {business.name} is a bookstore at Krishnaganj Chorha, inside the Rabindranath Tagore Complex.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a href={telLink} className="btn bg-forest text-paper hover:bg-clay"><Phone size={16} /> Call the store</a>
            <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="btn border border-ink/20 hover:border-clay hover:text-clay">
              <Navigation size={16} /> Get directions
            </a>
          </motion.div>

          <div className="mt-10 flex items-center gap-3">
            <span className="font-serif text-4xl font-bold">{business.rating}</span>
            <div>
              <div className="flex gap-0.5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={16} className={i < 4 ? 'fill-clay text-clay' : 'fill-clay/25 text-clay/25'} />
                ))}
              </div>
              <p className="mt-0.5 text-xs text-ink/60">{business.reviews} Google reviews</p>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-3 rotate-3 rounded-t-[999px] rounded-b-3xl bg-clay/20" />
          <SafeImage src={images.hero} alt="Shelves of books" className="relative aspect-[3/4] w-full rounded-t-[999px] rounded-b-3xl object-cover shadow-2xl" />
        </motion.div>
      </div>
    </section>
  )
}
