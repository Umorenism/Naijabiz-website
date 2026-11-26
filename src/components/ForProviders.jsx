import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon } from './Icons.jsx'
import { AREAS, SKILLS } from '../data.jsx'
import { isValidNigerianPhone, submitLead } from '../lib/leads.jsx'

const BENEFITS = [
  { icon: 'lock', text: 'Customers pay before you start — the money is held for you' },
  { icon: 'wallet', text: 'Get paid to your Niajabiz wallet as soon as the job is confirmed' },
  { icon: 'store', text: 'Your own store page with ratings, prices and photos' },
]

export default function ForProviders() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', phone: '', skill: '', area: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name or business name.'
    if (!isValidNigerianPhone(form.phone)) next.phone = 'Enter a valid Nigerian phone number, e.g. 0708 123 4567.'
    if (!form.skill) next.skill = 'Please choose your skill.'
    if (!form.area) next.area = 'Please choose your area.'
    setErrors(next)
    if (Object.keys(next).length) return

    setStatus('sending')
    try {
      await submitLead({ type: 'provider', ...form })
      navigate('/thank-you?type=provider')
    } catch (err) {
      setStatus('idle')
      setErrors({ form: err.message })
    }
  }

  return (
    <section id="for-providers" className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-wider text-brand-green">For Providers</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Earn Across Nigeria With Your Skill</h2>
          <p className="mt-4 text-lg text-brand-ink/80">
            <strong className="text-brand-ink">One Account, One Wallet.</strong> Earn as Provider, Spend as Customer.
          </p>
          <ul className="mt-8 space-y-4">
            {BENEFITS.map((b) => (
              <li key={b.text} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-green text-white">
                  <Icon name={b.icon} className="h-5 w-5" />
                </span>
                <span className="pt-2 font-semibold">{b.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={submit} noValidate className="rounded-3xl bg-brand-grey p-6 sm:p-8">
          <h3 className="text-xl font-extrabold">Register your interest</h3>
          <p className="mt-1 text-brand-ink/75">We will call you to verify and set up your store before launch.</p>

          <div className="mt-6 grid gap-4">
            <div>
              <label htmlFor="p-name" className="label">Name</label>
              <input id="p-name" className="field" autoComplete="name" value={form.name} onChange={update('name')}
                aria-invalid={!!errors.name} aria-describedby={errors.name ? 'p-name-err' : undefined} placeholder="Your name or business name" />
              {errors.name && <p id="p-name-err" className="error">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="p-phone" className="label">Phone</label>
              <input id="p-phone" className="field" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={update('phone')}
                aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'p-phone-err' : undefined} placeholder="0708 123 4567" />
              {errors.phone && <p id="p-phone-err" className="error">{errors.phone}</p>}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="p-skill" className="label">Skill</label>
                <select id="p-skill" className="field" value={form.skill} onChange={update('skill')}
                  aria-invalid={!!errors.skill} aria-describedby={errors.skill ? 'p-skill-err' : undefined}>
                  <option value="">Choose skill</option>
                  {SKILLS.map((s) => <option key={s}>{s}</option>)}
                </select>
                {errors.skill && <p id="p-skill-err" className="error">{errors.skill}</p>}
              </div>
              <div>
                <label htmlFor="p-area" className="label">Area</label>
                <select id="p-area" className="field" value={form.area} onChange={update('area')}
                  aria-invalid={!!errors.area} aria-describedby={errors.area ? 'p-area-err' : undefined}>
                  <option value="">Choose area</option>
                  {AREAS.filter((a) => a !== 'All Nigeria').map((a) => <option key={a}>{a}</option>)}
                  <option>Other Nigerian state</option>
                </select>
                {errors.area && <p id="p-area-err" className="error">{errors.area}</p>}
              </div>
            </div>
          </div>

          {errors.form && <p className="error">{errors.form}</p>}
          <button type="submit" disabled={status === 'sending'} className="btn btn-orange mt-6 w-full text-lg disabled:opacity-70">
            {status === 'sending' ? 'Sending…' : 'Become a Provider'}
          </button>
          <p className="mt-3 text-center text-sm text-brand-ink/70">Free to join. No payment needed.</p>
        </form>
      </div>
    </section>
  )
}
