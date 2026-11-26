import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="px-4 py-24 text-center">
      <p className="text-6xl font-extrabold text-brand-green">404</p>
      <h1 className="mt-4 text-2xl font-extrabold">This page doesn't exist</h1>
      <p className="mt-2 text-brand-ink/75">The page you're looking for may have moved.</p>
      <Link to="/" className="btn btn-orange mt-8">
        Go to Niajabiz home
      </Link>
    </section>
  )
}
