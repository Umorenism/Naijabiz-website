export default function Logo({ variant = 'onGreen', className = '' }) {
  const onGreen = variant === 'onGreen'
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white p-1">
        <img src="/niajabizlogo-preview.png" alt="" aria-hidden="true" className="h-full w-full object-contain" />
      </span>
      <span className="text-2xl font-extrabold tracking-tight">
        <span className={onGreen ? 'text-white' : 'text-brand-green'}>Niaja</span>
        <span className="text-brand-orange">biz</span>
      </span>
    </span>
  )
}
