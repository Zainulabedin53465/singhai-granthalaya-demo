import { BookOpen, Phone } from 'lucide-react'
import { business, telLink } from '../data/siteData'

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-paper/80 backdrop-blur-xl">
      <div className="wrap flex items-center justify-between py-3.5">
        <a href="#top" className="flex items-center gap-2.5" aria-label={business.name}>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-forest text-paper"><BookOpen size={18} /></span>
          <span className="font-serif text-lg font-bold">{business.name}</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex" aria-label="Main">
          <a href="#about" className="hover:text-clay">About</a>
          <a href="#visit" className="hover:text-clay">Visit</a>
        </nav>
        <a href={telLink} className="btn bg-forest !px-5 !py-2.5 text-paper hover:bg-clay">
          <Phone size={15} /> Call
        </a>
      </div>
    </header>
  )
}
