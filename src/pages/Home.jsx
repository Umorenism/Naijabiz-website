import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import Categories from '../components/Categories.jsx'
import HowItWorks from '../components/HowItWorks.jsx'
import Trust from '../components/Trust.jsx'
import FeaturedProviders from '../components/FeaturedProviders.jsx'
import ForProviders from '../components/ForProviders.jsx'
import Waitlist from '../components/Waitlist.jsx'
import FAQ from '../components/FAQ.jsx'

function scrollToId(id) {
  requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
}

export default function Home() {
  const location = useLocation()
  // Every new prefill gets a fresh id so the waitlist form re-mounts with the new values.
  const [prefill, setPrefill] = useState({ id: 0 })

  // Arriving from another page with a hash (e.g. /#faq) — scroll once rendered.
  useEffect(() => {
    if (location.hash) scrollToId(location.hash.slice(1))
  }, [location.hash])

  const sendToWaitlist = (data) => {
    setPrefill((p) => ({ ...data, id: p.id + 1 }))
    scrollToId('waitlist')
  }

  const handleSearch = ({ need, area }) => {
    const what = need || 'service'
    const where = area === 'All Nigeria' ? 'your state' : area
    sendToWaitlist({
      need,
      area,
      notice: `Niajabiz is launching soon! Join the waitlist and we'll alert you as soon as ${what} providers in ${where} are live.`,
    })
  }

  const handlePick = (category) =>
    sendToWaitlist({
      need: category,
      area: 'All Nigeria',
      notice: `Great choice! Join the waitlist to book a ${category} in your state the day we launch.`,
    })

  const handleBook = (provider) =>
    sendToWaitlist({
      need: provider.category,
      area: provider.area,
      provider: provider.name,
      notice: `Booking opens at launch. Join the waitlist and we'll let you know as soon as you can book ${provider.name}.`,
    })

  return (
    <>
      <Hero onSearch={handleSearch} />
      <Categories onPick={handlePick} />
      <HowItWorks />
      <Trust />
      <FeaturedProviders onBook={handleBook} />
      <ForProviders />
      <Waitlist key={prefill.id} prefill={prefill} />
      <FAQ />
    </>
  )
}
