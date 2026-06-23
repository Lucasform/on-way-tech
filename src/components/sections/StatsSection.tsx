import { Container } from '../ui/primitives'
import { stats } from '../../data/content'

export function StatsSection() {
  return (
    <section className="relative py-16">
      <Container>
        <div className="relative overflow-hidden rounded-card border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-8 sm:p-12">
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-600/15 blur-3xl" />
          <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center sm:text-left">
                <p className="text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl">
                  <span className="ow-gradient-text">{s.value}</span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
