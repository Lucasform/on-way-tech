import { Link, useParams } from 'react-router-dom'
import { PageHero } from '../components/layout/PageHero'
import { Container, Section, Card } from '../components/ui/primitives'
import { LinkButton } from '../components/ui/Button'
import { CTASection } from '../components/sections/CTASection'
import { IconArrowRight, IconCheck, IconPalette } from '../components/ui/icons'
import { getProduct, products } from '../data/products'
import { Seo } from '../components/Seo'

export function ProductDetail() {
  const { slug } = useParams()
  const product = getProduct(slug)

  if (!product) {
    return (
      <Section>
        <Container>
          <div className="py-20 text-center">
            <h1 className="text-2xl font-bold text-slate-50">Produto não encontrado</h1>
            <p className="mt-2 text-slate-400">O produto que você procura não existe ou foi movido.</p>
            <LinkButton to="/produtos" className="mt-6">Ver todos os produtos</LinkButton>
          </div>
        </Container>
      </Section>
    )
  }

  const others = products.filter((p) => p.slug !== product.slug)

  return (
    <>
      <Seo title={product.name} description={product.tagline} path={`/produtos/${product.slug}`} />
      <PageHero
        eyebrow={product.category}
        title={product.name}
        description={product.tagline}
      />

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-3">
            {/* Conteúdo principal */}
            <div className="lg:col-span-2">
              <p className="text-lg leading-relaxed text-slate-300">{product.summary}</p>
              <p className="mt-4 text-sm text-slate-400">
                <span className="font-semibold text-slate-300">Para quem é: </span>
                {product.audience}
              </p>

              <h2 className="mt-12 text-2xl font-bold text-slate-50">Funcionalidades</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {product.features.map((f) => (
                  <Card key={f.title} interactive>
                    <h3 className="text-base font-semibold text-slate-50">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.description}</p>
                  </Card>
                ))}
              </div>

              <div className="mt-12 rounded-card border border-brand-700/40 bg-gradient-to-br from-brand-950/30 to-slate-900/40 p-7">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/15 text-brand-300">
                    <IconPalette className="h-5 w-5" />
                  </span>
                  <h2 className="text-xl font-bold text-slate-50">O que você personaliza</h2>
                </div>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {product.customizable.map((c) => (
                    <li key={c} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Aside */}
            <aside className="space-y-6">
              <div className="sticky top-24 space-y-6">
                <Card>
                  <div className={`mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${product.accent} text-white shadow-lg`}>
                    <product.icon className="h-7 w-7" />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {product.metrics.map((m) => (
                      <div key={m.label} className="rounded-lg border border-slate-800 bg-slate-950/50 p-3 text-center">
                        <p className="text-xl font-bold text-slate-50">{m.value}</p>
                        <p className="mt-1 text-[11px] leading-tight text-slate-400">{m.label}</p>
                      </div>
                    ))}
                  </div>
                  <LinkButton to="/contato" variant="gradient" fullWidth className="mt-5">
                    Quero este produto
                  </LinkButton>
                  <LinkButton to="/produtos" variant="ghost" fullWidth size="sm" className="mt-2">
                    Comparar produtos
                  </LinkButton>
                </Card>

                <Card>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Destaques</p>
                  <ul className="mt-4 space-y-2.5">
                    {product.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-slate-300">
                        <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </aside>
          </div>

          {/* Outros produtos */}
          <div className="mt-16 border-t border-slate-800 pt-12">
            <h2 className="text-xl font-bold text-slate-50">Outros produtos</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {others.map((p) => (
                <Link
                  key={p.slug}
                  to={`/produtos/${p.slug}`}
                  className="group flex items-center gap-4 rounded-card border border-slate-800 bg-slate-900/40 p-5 transition-colors hover:border-brand-700/60"
                >
                  <div className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${p.accent} text-white`}>
                    <p.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-slate-50">{p.name}</p>
                    <p className="text-sm text-slate-400">{p.category}</p>
                  </div>
                  <IconArrowRight className="h-5 w-5 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-brand-400" />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </Section>
      <CTASection />
    </>
  )
}
