import { Icon } from './Icons.jsx'

// Customer waitlist. `prefill` comes from the hero search, a category tap or "Book Now".
export default function Waitlist({ prefill }) {
  return (
    <section id="waitlist" className="bg-brand-grey py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Join the Niajabiz Waitlist</h2>
          <p className="mt-3 text-lg text-brand-ink/75">
            Be first to book trusted providers across Nigeria when we launch. Join our WhatsApp community for updates.
          </p>
        </div>

        {prefill?.notice && (
          <p className="mt-6 flex items-start gap-3 rounded-2xl bg-white p-4 font-semibold ring-2 ring-brand-green" role="status">
            <Icon name="clock" className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" />
            {prefill.notice}
          </p>
        )}

        <div className="mt-8 rounded-3xl bg-white p-6 text-center shadow-[0_8px_30px_rgba(15,31,22,0.08)] sm:p-8">
          <a
            href="https://chat.whatsapp.com/Fmqu19hjriJ5reoSTyLS1y"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-orange w-full text-lg"
          >
            Join Waitlist on WhatsApp
          </a>
          <p className="mt-3 text-sm text-brand-ink/70">Join the Niajabiz WhatsApp community for launch updates.</p>
        </div>
      </div>
    </section>
  )
}
