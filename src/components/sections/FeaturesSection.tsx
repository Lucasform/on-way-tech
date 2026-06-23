import { Container, Section, SectionHeading } from '../ui/primitives'
import { features } from '../../data/content'

export function FeaturesSection() {
  return (
    <Section className="relative">
      <Container>
        <SectionHeading
          eyebrow="Por que a On Way Tech"
          title="Feito para facilitar a sua vida"
          description="O que muda quando você trabalha com um time que pensa primeiro em você, e não na tecnologia pela tecnologia."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-card border border-slate-800 bg-slate-800 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="group bg-slate-950 p-7 transition-colors hover:bg-slate-900/70">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-accent-400 transition-colors group-hover:border-brand-600 group-hover:text-brand-300">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-50">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
