import { Container, GradientText, Badge } from '../ui/primitives'
import { LinkButton } from '../ui/Button'
import { IconArrowRight, IconSparkles, IconCheck } from '../ui/icons'
import { products } from '../../data/products'

// Imagem de tech (Pexels, uso livre). Tem fallback: se falhar, o frame mostra o gradiente.
const TECH_IMG =
  'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=1400'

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

        {/* Visual principal: imagem de tech num frame com brilho + chips flutuantes */}
        <div className="relative mx-auto mt-4 max-w-5xl animate-fade-up pb-2">
          <div aria-hidden className="pointer-events-none absolute -inset-x-12 -top-10 h-48 rounded-full bg-brand-600/20 blur-[90px]" />
          <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-brand-900/40 to-slate-900 shadow-2xl shadow-brand-950/40">
            <img
              src={TECH_IMG}
              alt="Time de tecnologia construindo produtos digitais"
              loading="eager"
              className="aspect-[16/9] w-full object-cover opacity-90"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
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
