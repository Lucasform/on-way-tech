import { Container, Section, SectionHeading, Card } from '../ui/primitives'
import { IconQuote } from '../ui/icons'
import { testimonials } from '../../data/content'

export function TestimonialsSection() {
  return (
    <Section className="relative bg-slate-900/30">
      <Container>
        <SectionHeading
          eyebrow="Quem usa, recomenda"
          title="Resultado que aparece no dia a dia"
          description="Pessoas comuns resolvendo problemas reais. Sem mágica, só uma ferramenta que funciona."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Card key={i} className="flex flex-col">
              <IconQuote className="h-8 w-8 text-brand-500/50" />
              <p className="mt-4 flex-1 text-base leading-relaxed text-slate-200">{t.quote}</p>
              <div className="mt-6 border-t border-slate-800 pt-4">
                <p className="text-sm font-semibold text-slate-100">{t.author}</p>
                <p className="text-sm text-slate-400">{t.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  )
}
