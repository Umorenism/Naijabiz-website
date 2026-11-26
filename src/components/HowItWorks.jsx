import { Icon } from './Icons.jsx'
import { STEPS } from '../data.jsx'

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">How It Works</h2>
          <p className="mt-3 text-lg text-brand-ink/75">Four simple steps. Your money stays protected the whole way.</p>
        </div>

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative rounded-2xl bg-white p-6 shadow-[0_8px_30px_rgba(15,31,22,0.08)] ring-1 ring-brand-ink/5">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-green text-xl font-extrabold text-white">
                  {i + 1}
                </span>
                <Icon name={step.icon} className="h-7 w-7 text-brand-green" />
              </div>
              <h3 className="mt-5 text-lg font-extrabold leading-snug">{step.title}</h3>
              <p className="mt-2 text-brand-ink/75">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
