import { Container } from '../ui/primitives'
import { LinkButton } from '../ui/Button'
import { IconArrowRight } from '../ui/icons'

export function CTASection() {
  return (
    <section className="relative py-20 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-card border border-brand-700/40 bg-gradient-to-br from-brand-900/40 via-slate-900 to-slate-950 px-6 py-16 text-center sm:px-12">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-0 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-brand-600/25 blur-[100px]" />
            <div className="absolute bottom-0 right-10 h-48 w-48 rounded-full bg-accent-500/20 blur-3xl" />
          </div>
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Vamos colocar a sua ideia no ar?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">
              Escolha um produto para começar ou conte o que você precisa. A conversa é sem
              compromisso, e a gente já sai com um caminho na mão.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <LinkButton to="/contato" variant="gradient" size="lg" rightIcon={<IconArrowRight className="h-4 w-4" />}>
                Conversar com a gente
              </LinkButton>
              <LinkButton to="/produtos" variant="secondary" size="lg">
                Ver os produtos
              </LinkButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
