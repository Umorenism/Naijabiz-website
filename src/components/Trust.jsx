import { useState } from 'react'
import { Icon } from './Icons.jsx'

function Field({ label, value, locked }) {
  return (
    <div>
      <dt className="text-xs font-bold uppercase tracking-wider text-brand-ink/60">{label}</dt>
      <dd className={`mt-0.5 text-lg font-extrabold ${locked ? 'tracking-wide' : ''}`}>{value}</dd>
    </div>
  )
}

export default function Trust() {
  const [unlocked, setUnlocked] = useState(false)

  return (
    <section id="trust" className="bg-white pb-16 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl bg-brand-green p-6 text-white sm:p-10 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-brand-gold">
                <Icon name="shield" className="h-8 w-8" />
              </span>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Your Money Is Safe — We Hold It Until You Are Happy
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-white/90">
                <strong className="text-white">Pay-Before-Reveal</strong> keeps everyone honest. Before you pay, you only see a
                short preview of the provider. Once your payment is safely held by Niajabiz, their full name, phone number and
                address unlock so you can call or WhatsApp them straight away.
              </p>
              <ul className="mt-6 space-y-3 font-semibold">
                {['Provider is paid only after you confirm', 'Contact details stay private until booking', 'No more paying and praying'].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-gold text-brand-ink">
                      <Icon name="check" className="h-4 w-4" strokeWidth={3} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {/* Before payment */}
              <div className="flex flex-col rounded-2xl bg-white p-5 text-brand-ink">
                <p className="text-sm font-extrabold text-brand-ink/60">BEFORE PAYMENT</p>
                <dl className="mt-4 space-y-3">
                  <Field label="Name" value="Mfon E." locked />
                  <Field label="Phone" value="0708******" locked />
                  <Field label="State" value="Lagos" />
                </dl>
                <button type="button" onClick={() => setUnlocked(true)} className="btn btn-orange mt-6 w-full">
                  <Icon name="lock" className="h-5 w-5" />
                  Pay to Unlock
                </button>
              </div>

              {/* After payment */}
              <div
                className={`flex flex-col rounded-2xl p-5 text-brand-ink transition ${
                  unlocked ? 'bg-white ring-4 ring-brand-gold' : 'bg-white/90'
                }`}
                aria-live="polite"
              >
                <p className="flex items-center gap-1.5 text-sm font-extrabold text-brand-green">
                  <Icon name="unlock" className="h-4 w-4" /> AFTER PAYMENT
                </p>
                <dl className="mt-4 space-y-3">
                  <Field label="Full name" value="Mfon Edet" />
                  <Field label="Phone" value="0708 123 4567" />
                  <Field label="Address" value="Full address unlocked after payment" />
                </dl>
                <div className="mt-6 grid grid-cols-2 gap-2">
                  <button type="button" className="btn btn-green px-3 text-sm">
                    <Icon name="phone" className="h-4 w-4" /> Call
                  </button>
                  <button type="button" className="btn bg-brand-grey px-3 text-sm text-brand-ink">
                    <Icon name="chat" className="h-4 w-4" /> WhatsApp
                  </button>
                </div>
              </div>
              <p className="text-sm text-white/80 sm:col-span-2">Example provider for illustration. Tap “Pay to Unlock” to see the demo.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
