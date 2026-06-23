import { Container } from '../ui/primitives'

const tech = ['React', 'TypeScript', 'Next.js', 'Supabase', 'Vercel', 'Railway', 'Tailwind', 'Stripe', 'OpenAI', 'Claude']

export function TechStrip() {
  return (
    <section className="border-y border-slate-800 bg-slate-950 py-10">
      <Container>
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
          Feito com a mesma tecnologia das grandes do mercado
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {tech.map((t) => (
            <span key={t} className="text-lg font-semibold text-slate-600 transition-colors hover:text-slate-300">
              {t}
            </span>
          ))}
        </div>
      </Container>
    </section>
  )
}
