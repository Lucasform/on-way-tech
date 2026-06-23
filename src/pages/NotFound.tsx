import { Container } from '../components/ui/primitives'
import { LinkButton } from '../components/ui/Button'
import { Seo } from '../components/Seo'

export function NotFound() {
  return (
    <Container>
      <Seo title="Página não encontrada" description="Esta página não existe ou foi movida." />
      <div className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="text-7xl font-bold ow-gradient-text">404</p>
        <h1 className="mt-4 text-2xl font-bold text-slate-50">Página não encontrada</h1>
        <p className="mt-2 max-w-sm text-slate-400">
          O endereço que você acessou não existe ou foi movido.
        </p>
        <LinkButton to="/" variant="gradient" className="mt-7">
          Voltar para o início
        </LinkButton>
      </div>
    </Container>
  )
}
