import {
  IconBot,
  IconCode,
  IconCompass,
  IconHeadset,
  IconLayers,
  IconPlug,
  IconRocket,
  IconShield,
  IconZap,
} from '../components/ui/icons'

/* ── Serviços ───────────────────────────────────────────────────────────── */
export const services = [
  {
    icon: IconBot,
    title: 'Inteligência artificial',
    description:
      'Assistentes que respondem clientes, automações que fazem o trabalho repetitivo e análises que entendem os seus dados. IA onde ela realmente economiza o seu tempo.',
    items: ['Assistentes virtuais', 'Tarefas no automático', 'Respostas sobre seus dados', 'Conteúdo com IA'],
  },
  {
    icon: IconCode,
    title: 'Software sob medida',
    description:
      'Tem uma ideia ou um sistema que precisa evoluir? Construímos o seu produto do zero ou melhoramos o que já existe, para web e celular, com qualidade que dura.',
    items: ['Sites e sistemas', 'Aplicativos', 'Lojas e plataformas', 'Evolução do que existe'],
  },
  {
    icon: IconPlug,
    title: 'Integrações',
    description:
      'Pare de copiar e colar entre sistemas. Conectamos as ferramentas que você já usa para os dados fluírem sozinhos: WhatsApp, pagamentos, planilhas e muito mais.',
    items: ['WhatsApp e mensagens', 'Pagamentos online', 'Sistemas de gestão', 'Fim do trabalho manual'],
  },
  {
    icon: IconCompass,
    title: 'Consultoria e ideia no papel',
    description:
      'Antes de gastar com desenvolvimento, ajudamos você a desenhar a solução certa. Decisão boa no começo economiza tempo e dinheiro lá na frente.',
    items: ['Desenho da solução', 'Planejamento do produto', 'Escolha da tecnologia', 'Revisão do que existe'],
  },
]

/* ── Diferenciais ───────────────────────────────────────────────────────── */
export const features = [
  {
    icon: IconRocket,
    title: 'No ar em semanas',
    description: 'Você não espera meses para ver resultado. Começamos do que já está pronto e focamos no que importa.',
  },
  {
    icon: IconLayers,
    title: 'Com a sua cara',
    description: 'Você adquire o produto e deixa do seu jeito: marca, cores, regras e processos. Nada engessado.',
  },
  {
    icon: IconShield,
    title: 'Seus dados protegidos',
    description: 'Segurança e privacidade desde o primeiro dia. Os seus dados e os dos seus clientes ficam seguros.',
  },
  {
    icon: IconZap,
    title: 'Menos trabalho manual',
    description: 'A inteligência artificial cuida do repetitivo para você focar no que só você sabe fazer.',
  },
  {
    icon: IconPlug,
    title: 'Conecta com o que você usa',
    description: 'WhatsApp, pagamentos, planilhas e os sistemas do seu dia a dia, tudo conversando.',
  },
  {
    icon: IconHeadset,
    title: 'Gente de verdade do seu lado',
    description: 'Você fala com quem entende e acompanha de perto, antes, durante e depois do lançamento.',
  },
]

/* ── Processo ───────────────────────────────────────────────────────────── */
export const processSteps = [
  { step: '01', title: 'A gente escuta', description: 'Entendemos o seu problema, o seu público e o que você quer alcançar. Sem achismo.' },
  { step: '02', title: 'Desenhamos a solução', description: 'Mostramos o caminho, o escopo e o prazo antes de começar a construir.' },
  { step: '03', title: 'Construímos juntos', description: 'Entregas frequentes e visíveis, com você acompanhando a cada passo.' },
  { step: '04', title: 'Lançamos e cuidamos', description: 'Colocamos no ar, acompanhamos de perto e seguimos melhorando.' },
]

/* ── Planos ─────────────────────────────────────────────────────────────── */
export const plans = [
  {
    name: 'Experimente',
    price: 'Grátis',
    period: 'para testar',
    description: 'Conheça um produto sem compromisso e veja se faz sentido para você.',
    features: ['1 produto à escolha', 'Ambiente para testar', 'Marca On Way', 'Suporte por e-mail'],
    cta: 'Começar de graça',
    highlight: false,
  },
  {
    name: 'Seu negócio',
    price: 'Sob consulta',
    period: 'por produto',
    description: 'O produto com a sua marca, configurado e pronto para usar no dia a dia.',
    features: [
      'A sua marca em tudo',
      'Domínio próprio',
      'Integrações essenciais',
      'Regras do seu jeito',
      'Suporte prioritário',
    ],
    cta: 'Pedir proposta',
    highlight: true,
  },
  {
    name: 'Sob medida',
    price: 'Projeto',
    period: 'personalizado',
    description: 'Solução completa, integrações avançadas e inteligência artificial para o seu negócio.',
    features: [
      'Tudo do plano anterior',
      'Software feito do zero',
      'Inteligência artificial dedicada',
      'Integrações avançadas',
      'Acompanhamento de perto',
    ],
    cta: 'Falar com especialista',
    highlight: false,
  },
]

/* ── Depoimentos ────────────────────────────────────────────────────────── */
export const testimonials = [
  {
    quote:
      'Larguei as planilhas. Hoje eu olho uma tela e sei na hora quanto entrou, quanto saiu e quanto sobra.',
    author: 'Direção financeira',
    role: 'Empresa de serviços',
  },
  {
    quote:
      'Subimos a escola online com a nossa marca em poucas semanas. Os pais elogiam e a equipe parou de se perder em papel.',
    author: 'Coordenação pedagógica',
    role: 'Curso particular',
  },
  {
    quote:
      'O grupo do condomínio esvaziou, e para o bem. Os avisos chegam para todo mundo e as reservas pararam de dar confusão.',
    author: 'Síndica',
    role: 'Condomínio residencial',
  },
]

/* ── Estatísticas ───────────────────────────────────────────────────────── */
export const stats = [
  { value: '3+', label: 'produtos na vitrine, e novos criados sob demanda' },
  { value: '100%', label: 'personalizável, do logo às regras do seu negócio' },
  { value: 'Semanas', label: 'da primeira conversa até o seu produto no ar' },
  { value: '1 a 1', label: 'acompanhamento próximo, com gente de verdade' },
]

/* ── FAQ ────────────────────────────────────────────────────────────────── */
export const faq = [
  {
    q: 'Dá para deixar com a minha marca mesmo?',
    a: 'Dá sim. Você escolhe um dos produtos (Financial, Education ou Condo) e a gente ajusta as cores, o logo, o endereço do site e as regras para a sua realidade. Fica com a sua cara.',
  },
  {
    q: 'Preciso entender de tecnologia para usar?',
    a: 'Não. Os produtos são feitos para serem fáceis no dia a dia. E quando precisar, tem gente de verdade para ajudar você, sem termos complicados.',
  },
  {
    q: 'E se eu precisar de algo que não existe pronto?',
    a: 'A gente constrói. Além dos produtos prontos, criamos sites, sistemas, aplicativos e soluções com inteligência artificial feitos sob medida para o seu caso.',
  },
  {
    q: 'Como funciona essa parte de inteligência artificial?',
    a: 'Usamos IA para tirar o trabalho repetitivo do seu colo: responder clientes, organizar informação e gerar conteúdo. Só onde realmente economiza o seu tempo, sem modismo.',
  },
  {
    q: 'Quanto tempo até ficar pronto?',
    a: 'Produtos personalizados costumam ir ao ar em algumas semanas. Projetos do zero têm prazo combinado logo no começo, com entregas que você vai vendo acontecer.',
  },
  {
    q: 'E depois que entrega, fico sozinho?',
    a: 'De jeito nenhum. A gente acompanha de perto, ajuda quando surge dúvida e segue melhorando o seu produto ao longo do tempo.',
  },
]

/* ── Navegação ──────────────────────────────────────────────────────────── */
export const navLinks = [
  { label: 'Produtos', to: '/produtos' },
  { label: 'Serviços', to: '/servicos' },
  { label: 'Sobre', to: '/sobre' },
  { label: 'Contato', to: '/contato' },
]

export const CONTACT = {
  email: 'contato@onway.tech',
  whatsapp: 'https://wa.me/5500000000000',
  linkedin: 'https://www.linkedin.com/',
  github: 'https://github.com/',
}
