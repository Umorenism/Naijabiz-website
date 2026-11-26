import { Icon } from './Icons.jsx'
import { CATEGORIES } from '../data.jsx'

export default function Categories({ onPick }) {
  return (
    <section id="categories" className="bg-brand-grey py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Every service you need across Nigeria</h2>
          <p className="mt-3 text-lg text-brand-ink/75">Tap a category to get notified when providers go live near you.</p>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-6">
          {CATEGORIES.map((cat) => (
            <li key={cat.name}>
              <button
                type="button"
                onClick={() => onPick(cat.name)}
                className="flex h-full w-full flex-col items-center gap-3 rounded-2xl bg-white p-5 text-center shadow-sm ring-1 ring-brand-ink/5 transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-3 focus-visible:outline-brand-gold"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-green text-white">
                  <Icon name={cat.icon} className="h-7 w-7" />
                </span>
                <span className="font-extrabold">{cat.name}</span>
              </button>
            </li>
          ))}

          <li className="col-span-full">
            <a
              href="#for-providers"
              className="flex flex-col items-start gap-4 rounded-2xl bg-brand-orange p-6 text-brand-ink shadow-sm transition hover:brightness-105 sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-brand-orange">
                  <Icon name="store" className="h-7 w-7" />
                </span>
                <span>
                  <span className="block text-xl font-extrabold">My Category Not Here?</span>
                  <span className="block font-semibold">Create Your Own Store on Niajabiz</span>
                </span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-brand-ink">
                Create Store <Icon name="arrow" className="h-5 w-5" />
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
