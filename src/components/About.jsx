import { Reveal, SafeImage } from './ui'
import { images } from '../data/siteData'

export default function About() {
  return (
    <section id="about" className="bg-forest py-24 text-paper sm:py-32">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow !text-sand">About the store</p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl font-bold leading-tight sm:text-6xl">
            A neighbourhood bookstore, open six days a week.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/70">
            Drop in to browse, ask, and find your next read. Call the store to check if a
            particular book is available before you visit.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {images.strip.map((src, i) => (
            <Reveal key={src} delay={i * 0.1}>
              <SafeImage src={src} alt="Books" className="aspect-[4/5] w-full rounded-2xl object-cover transition-transform duration-700 hover:scale-[1.03]" />
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-xs text-paper/40">Demo imagery from Unsplash. Replace with the store's own photos.</p>
      </div>
    </section>
  )
}
