import { Link } from 'react-router-dom'
import { Container, Section, SectionHeading, Badge } from '../ui/primitives'
import { LinkButton } from '../ui/Button'
import { IconArrowRight, IconCheck } from '../ui/icons'
import { products } from '../../data/products'

export function ProductsSection() {
  return (
    <Section id="produtos" className="relative">
      <Container>
        <SectionHeading
          eyebrow="Nossa vitrine"
          title={<>Comece com um produto pronto, <span className="ow-gradient-text">com a sua cara</span></>}
          description="Esta é a nossa vitrine: pegue um produto que já funciona, deixe com a sua marca e comece hoje. E quando precisar de algo que não está aqui, a gente cria um novo sob medida para você."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {products.map((p) => (
            <Link
              key={p.slug}
              to={`/produtos/${p.slug}`}
              className="group relative flex flex-col overflow-hidden rounded-card border border-slate-800 bg-slate-900/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-700/60 hover:shadow-xl hover:shadow-brand-950/30"
            >
              <div className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${p.accent} text-white shadow-lg`}>
                <p.icon className="h-7 w-7" />
              </div>

              <Badge variant="neutral" className="mb-3 w-fit">{p.category}</Badge>
              <h3 className="text-xl font-bold text-slate-50">{p.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.tagline}</p>

              <ul className="mt-5 space-y-2">
                {p.highlights.slice(0, 3).map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-slate-300">
                    <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                    {h}
                  </li>
                ))}
              </ul>

              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand-400 transition-colors group-hover:text-brand-300">
                Conhecer
                <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-5 rounded-card border border-dashed border-slate-700 bg-slate-900/40 p-7 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="text-lg font-bold text-slate-50">Precisa de algo que não está na vitrine?</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-400">
              A vitrine é só o começo. Conte a sua ideia e a gente cria um produto novo sob medida para o seu negócio.
            </p>
          </div>
          <LinkButton to="/contato" variant="gradient" className="shrink-0" rightIcon={<IconArrowRight className="h-4 w-4" />}>
            Criar o meu produto
          </LinkButton>
        </div>
      </Container>
    </Section>
  )
}
