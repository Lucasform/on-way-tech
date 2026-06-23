import { Container, Section, SectionHeading } from '../ui/primitives'
import { processSteps } from '../../data/content'

export function ProcessSection() {
  return (
    <Section className="relative bg-slate-900/30">
      <Container>
        <SectionHeading
          eyebrow="Como trabalhamos"
          title="Da sua ideia até o produto no ar"
          description="Um caminho simples e claro, em que você acompanha cada passo e nunca fica no escuro."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-4">
          {processSteps.map((s, i) => (
            <div key={s.step} className="relative">
              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold text-brand-500/40">{s.step}</span>
                {i < processSteps.length - 1 && (
                  <span className="hidden h-px flex-1 bg-gradient-to-r from-brand-700/60 to-transparent md:block" />
                )}
              </div>
              <h3 className="mt-3 text-lg font-bold text-slate-50">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
