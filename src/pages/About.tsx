import { PageHero } from '../components/layout/PageHero'
import { Container, Section, Card, SectionHeading } from '../components/ui/primitives'
import { StatsSection } from '../components/sections/StatsSection'
import { CTASection } from '../components/sections/CTASection'
import { IconCompass, IconRocket, IconShield, IconUsers } from '../components/ui/icons'
import { Seo } from '../components/Seo'

const values = [
  { icon: IconRocket, title: 'Rápido, mas bem feito', description: 'Entregamos logo, sem deixar a qualidade de lado. Fazer certo vale mais do que fazer correndo.' },
  { icon: IconShield, title: 'Seus dados em primeiro lugar', description: 'Segurança e privacidade não são opcionais. Cuidamos disso desde o primeiro dia.' },
  { icon: IconUsers, title: 'Parceria de verdade', description: 'A gente fica perto, escuta e responde. Você não fala com robô nem fica esperando.' },
  { icon: IconCompass, title: 'Pensar antes de fazer', description: 'Desenhamos a solução certa antes de construir. Decisão boa no começo poupa tempo e dinheiro.' },
]

export function About() {
  return (
    <>
      <Seo
        title="Sobre"
        description="A On Way Tech transforma boas ideias em produtos digitais que funcionam, com engenharia, design e IA aplicada com critério."
        path="/sobre"
      />
      <PageHero
        eyebrow="Sobre"
        title={<>Gente que gosta de resolver problema com tecnologia</>}
        description="A On Way Tech nasceu para transformar boas ideias em produtos digitais que funcionam de verdade, com cuidado no detalhe e simplicidade para quem usa."
      />

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-slate-50">O que nos move</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-400">
                Software bom não pode ser privilégio de grande empresa. Por isso oferecemos
                produtos prontos e fáceis de deixar com a sua cara, e quando o desafio é
                único, construímos sob medida com o mesmo cuidado.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-400">
                Somos a casa da família OnWay: Financial, Education e Condo já estão prontos
                para o seu dia a dia, e produtos novos chegam sempre.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-50">Como pensamos</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-400">
                Tecnologia só vale a pena quando resolve um problema de verdade. Por isso
                começamos ouvindo você, desenhamos o caminho, e só então construímos, com
                entregas que você vê acontecer.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-400">
                Usamos inteligência artificial onde ela realmente ajuda, não por moda. E
                ficamos por perto em cada etapa.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <StatsSection />

      <Section className="bg-slate-900/30">
        <Container>
          <SectionHeading eyebrow="Valores" title="O que nos guia" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {values.map((v) => (
              <Card key={v.title} interactive className="flex items-start gap-4">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-brand-500/20 bg-brand-500/10 text-brand-300">
                  <v.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-50">{v.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{v.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <CTASection />
    </>
  )
}
