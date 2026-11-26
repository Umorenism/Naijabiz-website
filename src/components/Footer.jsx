import Logo from './Logo.jsx'
import { NAV_LINKS } from '../data.jsx'

export default function Footer() {
  return (
    <footer className="bg-brand-ink text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo variant="onGreen" />
            <p className="mt-4 text-white/80">
              Trusted service providers across Nigeria with escrow-protected payments. Only pay when the job is done.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3 font-semibold">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-white/85 hover:text-white">{l.label}</a>
                </li>
              ))}
              <li>
                <a href="/#waitlist" className="text-brand-orange hover:brightness-110">Join Waitlist</a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-sm text-white/70 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Niajabiz. Nigeria.</p>
          <p>Made for Nigerian businesses and the people who rely on them.</p>
        </div>
      </div>
    </footer>
  )
}
