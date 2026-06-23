import { Container, GradientText, Badge } from '../ui/primitives'
import { LinkButton } from '../ui/Button'
import { IconArrowRight, IconSparkles, IconCheck } from '../ui/icons'
import { products } from '../../data/products'

const CHART = [45, 70, 40, 85, 60, 95, 55, 78]
const STATS = [
  ['+38%', 'crescimento'],
  ['1.2k', 'clientes'],
  ['99.9%', 'uptime'],
]

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Glow + grid de fundo */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-slate bg-[size:44px_44px] opacity-[0.35] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_60%,transparent_100%)]" />
        <div className="absolute -top-40 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[120px]" />
        <div className="absolute top-20 right-0 h-72 w-72 rounded-full bg-accent-500/15 blur-[100px]" />
      </div>

      <Container className="relative">
        <div className="flex flex-col items-center pb-20 pt-20 text-center sm:pt-28">
          <Badge variant="brand" className="animate-fade-in">
            <IconSparkles className="h-3.5 w-3.5" />
            Produtos prontos, inteligência artificial e software sob medida
          </Badge>

          <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-slate-50 animate-fade-up sm:text-6xl">
            A sua ideia no ar, <GradientText>sem complicação</GradientText>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400 animate-fade-up sm:text-xl">
            A On Way Tech transforma ideias em produtos digitais que funcionam. Escolha um
            produto pronto e deixe com a sua cara, ou conte o seu desafio e a gente constrói
            do zero. Sem termos difíceis, com gente de verdade do seu lado.
          </p>

          <div className="mt-9 flex flex-col gap-3 animate-fade-up sm:flex-row">
            <LinkButton to="/produtos" variant="gradient" size="lg" rightIcon={<IconArrowRight className="h-4 w-4" />}>
              Ver os produtos
            </LinkButton>
            <LinkButton to="/contato" variant="secondary" size="lg">
              Conversar com a gente
            </LinkButton>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-500">
            {['No ar em semanas', 'Com a sua marca', 'Seus dados seguros', 'Suporte de verdade'].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5">
                <IconCheck className="h-4 w-4 text-accent-400" />
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Visual principal: mockup de produto (browser + dashboard) renderizado */}
        <div className="relative mx-auto mt-4 max-w-5xl animate-fade-up pb-2">
          <div aria-hidden className="pointer-events-none absolute -inset-x-12 -top-10 h-48 rounded-full bg-brand-600/25 blur-[90px]" />
          <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl shadow-brand-950/40">
            {/* barra do navegador */}
            <div className="flex items-center gap-2 border-b border-slate-800 bg-slate-950/60 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400/70" />
              <span className="h-3 w-3 rounded-full bg-amber-400/70" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/70" />
              <span className="ml-3 rounded-md bg-slate-800/80 px-3 py-1 text-[11px] text-slate-400">app.onway.tech</span>
            </div>
            {/* corpo do app */}
            <div className="grid grid-cols-[1fr] sm:grid-cols-[150px_1fr]">
              {/* sidebar */}
              <div className="hidden flex-col gap-3 border-r border-slate-800 bg-slate-950/40 p-4 sm:flex">
                <div className="mb-1 flex items-center gap-2">
                  <span className="h-5 w-5 rounded-md bg-gradient-to-br from-brand-500 to-accent-500" />
                  <span className="h-2.5 w-16 rounded bg-slate-700" />
                </div>
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded ${i === 1 ? 'bg-brand-400' : 'bg-slate-700'}`} />
                    <span className={`h-2 rounded ${i === 1 ? 'w-20 bg-slate-500' : 'w-16 bg-slate-800'}`} />
                  </div>
                ))}
              </div>
              {/* conteúdo */}
              <div className="p-5 sm:p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="h-3 w-32 rounded bg-slate-700" />
                  <span className="h-7 w-24 rounded-lg bg-brand-600/80" />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {STATS.map(([n, l]) => (
                    <div key={l} className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                      <div className="text-base font-bold text-slate-100 sm:text-lg">{n}</div>
                      <div className="mt-1.5 text-[10px] text-slate-500">{l}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                  <div className="mb-3 h-2.5 w-24 rounded bg-slate-700" />
                  <div className="flex h-24 items-end gap-1.5 sm:h-28 sm:gap-2">
                    {CHART.map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-gradient-to-t from-brand-700 to-accent-400"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -left-3 top-1/3 hidden animate-float items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2.5 text-xs shadow-xl sm:flex">
            <IconSparkles className="h-4 w-4 text-accent-400" />
            <span className="font-medium text-slate-100">IA aplicada de verdade</span>
          </div>
          <div
            className="absolute -right-3 bottom-10 hidden animate-float items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2.5 text-xs shadow-xl sm:flex"
            style={{ animationDelay: '1.6s' }}
          >
            <IconCheck className="h-4 w-4 text-emerald-400" />
            <span className="font-medium text-slate-100">No ar em semanas</span>
          </div>
        </div>

        {/* Produtos em destaque */}
        <div className="relative mx-auto mt-12 grid max-w-5xl gap-4 pb-4 sm:grid-cols-3">
          {products.map((p, i) => (
            <div
              key={p.slug}
              className="rounded-card border border-slate-800 bg-slate-900/70 p-5 backdrop-blur animate-fade-up transition-transform duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${0.1 * i}s` }}
            >
              <div className={`mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${p.accent} text-white`}>
                <p.icon className="h-5 w-5" />
              </div>
              <p className="text-sm font-semibold text-slate-100">{p.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{p.category}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
