import { Container, Section, SectionHeading, Card } from '../ui/primitives'
import { IconCheck } from '../ui/icons'
import { services } from '../../data/content'

export function ServicesSection() {
  return (
    <Section id="servicos" className="relative bg-slate-900/30">
      <Container>
        <SectionHeading
          eyebrow="Serviços"
          title={<>Precisa de algo único? <span className="ow-gradient-text">A gente constrói</span></>}
          description="Quando o pronto não basta, criamos do zero. Tecnologia, design e inteligência artificial para resolver o problema real do seu negócio."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {services.map((s) => (
            <Card key={s.title} interactive className="flex flex-col">
              <div className="flex items-start gap-4">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-brand-500/20 bg-brand-500/10 text-brand-300">
                  <s.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-50">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{s.description}</p>
                </div>
              </div>
              <ul className="mt-5 grid grid-cols-2 gap-2">
                {s.items.map((it) => (
                  <li key={it} className="flex items-center gap-2 text-sm text-slate-300">
                    <IconCheck className="h-4 w-4 shrink-0 text-accent-400" />
                    {it}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  )
}
