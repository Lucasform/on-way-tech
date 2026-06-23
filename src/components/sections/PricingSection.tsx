import { Container, Section, SectionHeading, Badge } from '../ui/primitives'
import { LinkButton } from '../ui/Button'
import { IconCheck } from '../ui/icons'
import { cn } from '../../lib/cn'
import { plans } from '../../data/content'

export function PricingSection() {
  return (
    <Section id="planos" className="relative">
      <Container>
        <SectionHeading
          eyebrow="Planos"
          title="Comece simples e cresça no seu ritmo"
          description="Do teste gratuito ao projeto completo com inteligência artificial. Você escolhe por onde começar e a gente vai junto."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                'relative flex h-full flex-col rounded-card border p-7',
                plan.highlight
                  ? 'border-brand-600/60 bg-gradient-to-b from-brand-950/40 to-slate-900/60 shadow-xl shadow-brand-950/30'
                  : 'border-slate-800 bg-slate-900/40',
              )}
            >
              {plan.highlight && (
                <Badge variant="brand" className="absolute -top-3 left-7">Mais escolhido</Badge>
              )}
              <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-300">{plan.name}</h3>
              <div className="mt-2 flex items-baseline gap-1.5 leading-tight">
                <span className="text-2xl font-bold text-slate-50 sm:text-3xl">{plan.price}</span>
                <span className="whitespace-nowrap text-sm text-slate-400">/ {plan.period}</span>
              </div>
              <p className="mt-3 min-h-[2.75rem] text-sm leading-relaxed text-slate-400">{plan.description}</p>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                    {f}
                  </li>
                ))}
              </ul>

              <LinkButton
                to="/contato"
                variant={plan.highlight ? 'gradient' : 'secondary'}
                fullWidth
                className="mt-7"
              >
                {plan.cta}
              </LinkButton>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-slate-500">
          O valor final depende do que você quer personalizar. Conte o seu caso e a gente monta uma proposta justa, sem surpresa.
        </p>
      </Container>
    </Section>
  )
}
