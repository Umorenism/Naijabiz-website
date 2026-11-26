import { useState } from 'react'
import { Icon, Stars } from './Icons.jsx'
import { AREAS } from '../data.jsx'

export default function Hero({ onSearch }) {
  const [need, setNeed] = useState('')
  const [area, setArea] = useState(AREAS[0])

  const submit = (e) => {
    e.preventDefault()
    onSearch({ need: need.trim(), area })
  }

  return (
    <section id="top" className="relative overflow-hidden bg-brand-green text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[1.25fr_1fr] lg:pb-24 lg:pt-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold ring-1 ring-white/20">
            <Icon name="shield" className="h-4 w-4 text-brand-gold" />
            Escrow-protected payments across Nigeria
          </p>

          <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[3.4rem]">
            Find Trusted Barbers, Plumbers and Agents Across Nigeria —{' '}
            <span className="text-brand-gold">Pay Safely, Only Pay When Job Is Done</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">
            Your money is held by Niajabiz until you confirm the job. No more provider disappearing with your money.
          </p>

          {/* Search */}
          <form
            onSubmit={submit}
            role="search"
            className="mt-8 flex flex-col gap-2 rounded-3xl bg-white p-2 text-brand-ink shadow-xl sm:flex-row sm:items-center sm:rounded-full"
          >
            <label htmlFor="hero-need" className="sr-only">
              What do you need?
            </label>
            <div className="flex flex-1 items-center gap-2 px-3">
              <Icon name="search" className="h-5 w-5 shrink-0 text-brand-green" />
              <input
                id="hero-need"
                type="text"
                value={need}
                onChange={(e) => setNeed(e.target.value)}
                placeholder="What do you need? e.g Barber"
                className="min-h-12 w-full bg-transparent text-base placeholder:text-brand-ink/60 focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-2 border-t border-brand-ink/10 px-3 sm:border-l sm:border-t-0">
              <Icon name="pin" className="h-5 w-5 shrink-0 text-brand-green" />
              <label htmlFor="hero-area" className="sr-only">
                Location
              </label>
              <select
                id="hero-area"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="min-h-12 w-full cursor-pointer bg-transparent pr-2 text-base font-semibold focus:outline-none sm:w-44"
              >
                {AREAS.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn btn-orange w-full sm:w-auto">
              <Icon name="search" className="h-5 w-5" />
              Search
            </button>
          </form>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href="#waitlist" className="btn btn-orange">
              <Icon name="download" className="h-5 w-5" />
              Download App
              <span className="rounded-full bg-brand-ink/10 px-2 py-0.5 text-xs font-bold">Coming Soon</span>
            </a>
            <a href="#for-providers" className="btn btn-white">
              Become a Provider
              <Icon name="arrow" className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Escrow illustration */}
        <div className="hidden lg:block" aria-hidden="true">
          <div className="mx-auto max-w-sm rotate-1 rounded-3xl bg-white p-6 text-brand-ink shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-brand-ink/70">Booking #UB-1042</span>
              <span className="rounded-full bg-brand-grey px-3 py-1 text-xs font-bold text-brand-green">In escrow</span>
            </div>
            <div className="mt-5 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-green font-extrabold text-white">MB</div>
              <div>
                <p className="flex items-center gap-1.5 font-bold">
                  Mfon Barber
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-brand-gold px-1.5 py-0.5 text-[10px] font-extrabold">
                    <Icon name="shield" className="h-3 w-3" strokeWidth={2.5} /> Verified
                  </span>
                </p>
                <p className="flex items-center gap-1 text-sm text-brand-ink/70">
                  <Stars rating={4.9} className="h-3.5 w-3.5" /> 4.9 · Lagos
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between rounded-2xl bg-brand-grey p-4">
              <div>
                <p className="text-sm font-semibold text-brand-ink/70">Held safely by Niajabiz</p>
                <p className="text-2xl font-extrabold text-brand-green">₦5,000</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-green text-white">
                <Icon name="lock" className="h-6 w-6" />
              </div>
            </div>
            <ol className="mt-5 space-y-3 text-sm font-semibold">
              <li className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-green text-white"><Icon name="check" className="h-4 w-4" strokeWidth={3} /></span>
                Paid to Niajabiz
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-green text-white"><Icon name="check" className="h-4 w-4" strokeWidth={3} /></span>
                Job in progress
              </li>
              <li className="flex items-center gap-3 text-brand-ink/70">
                <span className="h-6 w-6 rounded-full border-2 border-brand-ink/25" />
                You confirm, provider gets paid
              </li>
            </ol>
            <div className="btn btn-green mt-5 w-full">Confirm job done</div>
          </div>
        </div>
      </div>
    </section>
  )
}
