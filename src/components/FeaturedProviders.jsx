import { Icon, Stars } from './Icons.jsx'
import { PROVIDERS } from '../data.jsx'

function initials(name) {
  return name
    .replace(/[^A-Za-z ]/g, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

function ProviderCard({ p, onBook }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_8px_30px_rgba(15,31,22,0.08)] ring-1 ring-brand-ink/5">
      <div className="relative aspect-[4/3] bg-brand-grey">
        {p.photo ? (
          <img src={p.photo} alt={`${p.name} work sample`} className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-brand-green">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-green text-2xl font-extrabold text-white">
              {initials(p.name)}
            </span>
            <span className="flex items-center gap-1 text-xs font-semibold text-brand-ink/60">
              <Icon name="camera" className="h-4 w-4" /> Photo coming soon
            </span>
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-brand-green shadow-sm">{p.category}</span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-extrabold leading-snug">{p.name}</h3>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brand-gold px-2 py-1 text-xs font-extrabold text-brand-ink">
            <Icon name="shield" className="h-3.5 w-3.5" strokeWidth={2.5} /> Verified
          </span>
        </div>

        <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
          <Stars rating={p.rating} />
          <span className="font-bold">{p.rating}</span>
          <span className="text-brand-ink/70">· {p.jobs} jobs</span>
        </p>

        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <dt className="sr-only">Location</dt>
            <Icon name="pin" className="h-4 w-4 text-brand-green" />
            <dd className="font-semibold">{p.area}</dd>
          </div>
          <div className="flex items-center gap-2">
            <dt className="sr-only">Delivery</dt>
            <Icon name="clock" className="h-4 w-4 text-brand-green" />
            <dd className="font-semibold">Delivery: {p.delivery}</dd>
          </div>
          <div className="flex items-center gap-2">
            <dt className="sr-only">Phone</dt>
            <Icon name="phone" className="h-4 w-4 text-brand-green" />
            <dd className="font-semibold tracking-wide">
              {p.phone} <span className="font-normal tracking-normal text-brand-ink/60">(unlocks after payment)</span>
            </dd>
          </div>
        </dl>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <p className="text-lg font-extrabold text-brand-green">
            <span className="text-sm font-semibold text-brand-ink/70">From </span>
            {p.price}
          </p>
          <button type="button" onClick={() => onBook(p)} className="btn btn-orange">
            Book Now
          </button>
        </div>
      </div>
    </article>
  )
}

export default function FeaturedProviders({ onBook }) {
  return (
    <section id="providers" className="bg-brand-grey py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Featured Providers</h2>
          <p className="mt-3 text-lg text-brand-ink/75">
            A preview of the verified providers coming to Niajabiz. Book now to save your spot for launch.
          </p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROVIDERS.map((p) => (
            <ProviderCard key={p.name} p={p} onBook={onBook} />
          ))}
        </div>
      </div>
    </section>
  )
}
