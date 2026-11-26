import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Icon } from '../components/Icons.jsx'

export default function ThankYou() {
  const [params] = useSearchParams()
  const isProvider = params.get('type') === 'provider'

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const shareText = encodeURIComponent(
    `I just joined the Niajabiz waitlist! Book trusted barbers, plumbers and agents across Nigeria, and only pay when the job is done. Join here: ${window.location.origin}`
  )

  return (
    <section className="bg-brand-grey px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 text-center shadow-[0_8px_30px_rgba(15,31,22,0.08)] sm:p-10">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-green text-white">
          <Icon name="check" className="h-8 w-8" strokeWidth={3} />
        </span>
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight">
          {isProvider ? "You're on the provider list!" : "You're on the waitlist!"}
        </h1>
        <p className="mt-3 text-lg text-brand-ink/75">
          {isProvider
            ? 'Thank you! Our team will call you to verify your details and set up your Niajabiz store before launch.'
            : "Thank you! We'll send you an SMS or WhatsApp message the moment Niajabiz launches in your state."}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a href={`https://wa.me/?text=${shareText}`} target="_blank" rel="noopener noreferrer" className="btn btn-orange">
            <Icon name="chat" className="h-5 w-5" />
            Share on WhatsApp
          </a>
          <Link to="/" className="btn btn-green">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  )
}
