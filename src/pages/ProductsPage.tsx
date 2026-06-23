import { Link } from 'react-router-dom'
import { PageHero } from '../components/layout/PageHero'
import { Container, Section, Badge } from '../components/ui/primitives'
import { CTASection } from '../components/sections/CTASection'
import { IconArrowRight, IconCheck } from '../components/ui/icons'
import { products } from '../data/products'
import { Seo } from '../components/Seo'

export function ProductsPage() {
  return (
    <>
      <Seo
        title="Produtos"
        description="On Way Financial, Education e Condo: produtos SaaS prontos para você adquirir, deixar com a sua marca e começar hoje. E o que não está na vitrine, a gente cria sob medida."
        path="/produtos"
      />
      <PageHero
        eyebrow="Nossa vitrine"
        title={<>Produtos prontos para a sua marca</>}
        description="Soluções que já funcionam e você deixa com a sua cara, de ponta a ponta. Comece por uma delas hoje, e quando precisar de algo diferente, a gente cria um produto novo sob medida."
      />
      <Section>
        <Container>
          <div className="grid gap-6">
            {products.map((p, i) => (
              <div
                key={p.slug}
                className="grid items-center gap-8 rounded-card border border-slate-800 bg-slate-900/40 p-7 sm:p-9 lg:grid-cols-2"
              >
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${p.accent} text-white shadow-lg`}>
                    <p.icon className="h-7 w-7" />
                  </div>
                  <Badge variant="neutral" className="mb-3">{p.category}</Badge>
                  <h2 className="text-2xl font-bold text-slate-50">{p.name}</h2>
                  <p className="mt-2 text-base leading-relaxed text-slate-400">{p.summary}</p>
                  <Link
                    to={`/produtos/${p.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand-400 hover:text-brand-300"
                  >
                    Ver detalhes do produto
                    <IconArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="rounded-card border border-slate-800 bg-slate-950/60 p-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Destaques</p>
                    <ul className="mt-4 space-y-3">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5 text-sm text-slate-200">
                          <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
      <CTASection />
    </>
  )
}
