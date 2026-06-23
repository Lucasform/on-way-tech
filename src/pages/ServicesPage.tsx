import { PageHero } from '../components/layout/PageHero'
import { Container, Section, Card, SectionHeading } from '../components/ui/primitives'
import { ProcessSection } from '../components/sections/ProcessSection'
import { CTASection } from '../components/sections/CTASection'
import { IconCheck } from '../components/ui/icons'
import { services } from '../data/content'
import { Seo } from '../components/Seo'

export function ServicesPage() {
  return (
    <>
      <Seo
        title="Serviços"
        description="Inteligência artificial, software sob medida, integrações e consultoria. Do primeiro rascunho ao produto no ar, com foco no que traz resultado."
        path="/servicos"
      />
      <PageHero
        eyebrow="Serviços"
        title={<>Tecnologia a serviço do seu negócio</>}
        description="Do primeiro rascunho até o produto no ar. A gente desenha, constrói e cuida, com foco no que traz resultado para você."
      />

      <Section>
        <Container>
          <SectionHeading
            eyebrow="O que fazemos"
            title="Do começo ao fim, com você"
            description="Junte o que precisar: um assistente de IA, uma integração que economiza horas ou um produto inteiro feito sob medida."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {services.map((s) => (
              <Card key={s.title} interactive className="flex flex-col">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-brand-500/20 bg-brand-500/10 text-brand-300">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-50">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.description}</p>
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

      <ProcessSection />
      <CTASection />
    </>
  )
}
