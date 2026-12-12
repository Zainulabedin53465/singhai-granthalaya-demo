import { MapPin, Phone, Clock } from 'lucide-react'
import { Reveal, getStatus } from './ui'
import { business, hours, telLink, mapsLink, mapsEmbed } from '../data/siteData'

const fmt = (h) => `${h > 12 ? h - 12 : h}:00 ${h >= 12 ? 'PM' : 'AM'}`

export default function Visit() {
  const { day, isOpen } = getStatus(hours)
  return (
    <section id="visit" className="py-24 sm:py-32">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Visit us</p>
          <h2 className="mt-4 font-serif text-4xl font-bold sm:text-6xl">Come browse.</h2>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="space-y-6">
            <Reveal>
              <div className="rounded-3xl border border-ink/10 bg-white/60 p-7">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 font-serif text-2xl font-bold"><Clock size={20} className="text-clay" /> Opening hours</h3>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${isOpen ? 'bg-forest/10 text-forest' : 'bg-clay/10 text-clay'}`}>
                    {isOpen ? 'Open now' : 'Closed now'}
                  </span>
                </div>
                <ul className="mt-5 divide-y divide-ink/10 text-sm">
                  {hours.map((h, i) => (
                    <li key={h.day} className={`flex justify-between py-2.5 ${i === day ? 'font-bold text-forest' : ''}`}>
                      <span>{h.day}</span>
                      <span>{h.open ? `${fmt(h.open[0])} – ${fmt(h.open[1])}` : 'Closed'}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="grid gap-4 sm:grid-cols-2">
                <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="rounded-3xl border border-ink/10 bg-white/60 p-6 transition hover:-translate-y-1 hover:border-clay">
                  <MapPin className="text-clay" />
                  <p className="mt-4 text-sm leading-relaxed">{business.address}</p>
                </a>
                <a href={telLink} className="rounded-3xl border border-ink/10 bg-white/60 p-6 transition hover:-translate-y-1 hover:border-clay">
                  <Phone className="text-clay" />
                  <p className="mt-4 font-serif text-2xl font-bold">{business.phoneDisplay}</p>
                  <p className="text-xs text-ink/60">Tap to call</p>
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="h-full min-h-[26rem] overflow-hidden rounded-3xl border border-ink/10">
              <iframe title="Map of Singhai Granthalaya" src={mapsEmbed} loading="lazy" className="h-full min-h-[26rem] w-full border-0" allowFullScreen />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
