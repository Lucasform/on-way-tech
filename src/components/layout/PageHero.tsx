import { Container, Badge } from '../ui/primitives'

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string
  title: React.ReactNode
  description?: React.ReactNode
}) {
  return (
    <section className="relative overflow-hidden border-b border-slate-800">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-slate bg-[size:44px_44px] opacity-25 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_50%,transparent_100%)]" />
        <div className="absolute -top-32 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-brand-600/15 blur-[110px]" />
      </div>
      <Container className="relative">
        <div className="max-w-3xl py-20 sm:py-24">
          {eyebrow && (
            <Badge variant="brand" className="mb-4 animate-fade-in">
              {eyebrow}
            </Badge>
          )}
          <h1 className="text-4xl font-bold tracking-tight text-slate-50 animate-fade-up sm:text-5xl">{title}</h1>
          {description && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-400 animate-fade-up">{description}</p>
          )}
        </div>
      </Container>
    </section>
  )
}
