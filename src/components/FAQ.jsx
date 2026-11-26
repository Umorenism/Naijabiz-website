import { Icon } from './Icons.jsx'
import { FAQS } from '../data.jsx'

export default function FAQ() {
  return (
    <section id="faq" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">Frequently Asked Questions</h2>
        <div className="mt-10 space-y-3">
          {FAQS.map((item) => (
            <details key={item.q} className="group rounded-2xl bg-brand-grey p-5 open:ring-2 open:ring-brand-green">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-extrabold [&::-webkit-details-marker]:hidden">
                {item.q}
                <Icon name="chevron" className="h-5 w-5 shrink-0 text-brand-green transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 leading-relaxed text-brand-ink/80">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
