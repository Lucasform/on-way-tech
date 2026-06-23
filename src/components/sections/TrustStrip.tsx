import { Container } from '../ui/primitives'
import { IconShield, IconCheck, IconLayers, IconClock } from '../ui/icons'

/* Faixa de selos de confiança (estilo Principia): segurança, compliance e garantia. */
const seals = [
  { icon: IconShield, label: 'Dados isolados por cliente' },
  { icon: IconCheck, label: 'Conformidade com a LGPD' },
  { icon: IconLayers, label: 'Pagamento seguro via Stripe' },
  { icon: IconClock, label: 'Teste de 7 dias, sem cartão' },
]

export function TrustStrip() {
  return (
    <section className="border-b border-slate-800 bg-slate-950">
      <Container>
        <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-3 py-6 sm:gap-x-4">
          {seals.map((s) => (
            <li
              key={s.label}
              className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/50 px-4 py-2 text-sm text-slate-300"
            >
              <s.icon className="h-4 w-4 text-accent-400" />
              {s.label}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
