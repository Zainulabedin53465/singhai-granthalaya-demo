import { business, DISCLAIMER } from '../data/siteData'

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-ink py-10 text-paper">
      <div className="wrap flex flex-col justify-between gap-4 text-sm sm:flex-row sm:items-center">
        <div>
          <p className="font-serif text-xl font-bold">{business.name}</p>
          <p className="mt-1 text-paper/60">{business.address}</p>
        </div>
        <div className="text-xs text-paper/50 sm:text-right">
          <p className="font-semibold text-paper/80">{DISCLAIMER}</p>
          <p className="mt-1">&copy; {new Date().getFullYear()} Design concept. Details from public listings.</p>
        </div>
      </div>
    </footer>
  )
}
