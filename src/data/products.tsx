import { IconBuilding, IconChart, IconGraduation } from '../components/ui/icons'

export interface Product {
  slug: string
  name: string
  tagline: string
  category: string
  icon: typeof IconChart
  /** Gradiente tailwind para o card/acento do produto. */
  accent: string
  summary: string
  audience: string
  highlights: string[]
  features: { title: string; description: string }[]
  customizable: string[]
  metrics: { value: string; label: string }[]
}

export const products: Product[] = [
  {
    slug: 'financial',
    name: 'On Way Financial',
    tagline: 'Saiba para onde vai o seu dinheiro, sem planilha e sem dor de cabeça.',
    category: 'Finanças',
    icon: IconChart,
    accent: 'from-teal-500 to-emerald-500',
    summary:
      'O seu dinheiro organizado em um lugar só. Junte contas, cartões e gastos, registre um lançamento em segundos pelo WhatsApp e veja, na hora, quanto você tem e para onde está indo. Serve para a sua vida e para a sua empresa.',
    audience: 'Pessoas, autônomos e empresas que querem clareza sobre o próprio dinheiro.',
    highlights: [
      'Quanto você tem, agora, em uma tela',
      'Lance um gasto pelo WhatsApp em segundos',
      'Categorias preenchidas sozinhas',
      'Metas e relatórios fáceis de entender',
    ],
    features: [
      { title: 'Registre em segundos', description: 'Mandou uma mensagem, lançou. Receitas e despesas entram pelo WhatsApp, por importação ou na mão, já categorizadas.' },
      { title: 'Tudo em uma tela', description: 'Contas, cartões e carteiras juntos, com saldo do mês e aviso quando algo foge do esperado.' },
      { title: 'Relatórios que você entende', description: 'Veja onde gasta mais, acompanhe a evolução e exporte para o contador quando precisar.' },
      { title: 'Use com quem quiser', description: 'Compartilhe com sócio ou família e defina quem vê e quem edita.' },
    ],
    customizable: [
      'A sua cara: cores, logo e domínio próprio',
      'Categorias e automações do seu jeito',
      'Conexão com bancos, sistemas e WhatsApp',
      'Relatórios e painéis sob medida',
    ],
    metrics: [
      { value: '5s', label: 'para lançar um gasto' },
      { value: '1 tela', label: 'para ver tudo' },
      { value: '6+', label: 'fontes conectadas' },
    ],
  },
  {
    slug: 'education',
    name: 'On Way Education',
    tagline: 'A sua escola ou curso online, com a sua marca, pronta para crescer.',
    category: 'Educação',
    icon: IconGraduation,
    accent: 'from-violet-500 to-fuchsia-500',
    summary:
      'Tudo o que uma escola, curso ou educador precisa para ensinar e cobrar online: turmas, alunos, conteúdos e avaliações em um lugar só. Cada instituição tem o seu ambiente, com os dados protegidos e separados dos demais.',
    audience: 'Escolas, cursos livres e educadores que querem vender conhecimento online.',
    highlights: [
      'Cada escola no seu ambiente, com dados protegidos',
      'Turmas, matérias e alunos organizados',
      'Provas e acompanhamento de quem está aprendendo',
      'Login seguro com verificação em duas etapas',
    ],
    features: [
      { title: 'Cada escola no seu espaço', description: 'Os dados de cada instituição ficam separados e protegidos, sem se misturar com os de outras.' },
      { title: 'Gestão acadêmica simples', description: 'Turmas, matérias, professores, alunos e matrículas em um fluxo só, fácil de operar.' },
      { title: 'Aulas e avaliações', description: 'Publique conteúdo, aplique atividades e provas e veja o progresso de cada aluno.' },
      { title: 'Pronto para vender', description: 'Planos e pagamento online já integrados para você cobrar desde o primeiro dia.' },
    ],
    customizable: [
      'A marca da sua instituição em tudo',
      'Conteúdo e módulos por matéria',
      'Sugestão de material com inteligência artificial',
      'Planos, preços e cobrança do seu jeito',
    ],
    metrics: [
      { value: 'Sua', label: 'marca, do início ao fim' },
      { value: 'Dados', label: 'protegidos e separados' },
      { value: '2 etapas', label: 'de login seguro' },
    ],
  },
  {
    slug: 'condo',
    name: 'On Way Condo',
    tagline: 'O condomínio organizado e todo mundo bem informado, sem grupo de WhatsApp lotado.',
    category: 'Condomínios',
    icon: IconBuilding,
    accent: 'from-accent-500 to-amber-500',
    summary:
      'A vida do síndico e do morador mais fácil. Cadastro de unidades, avisos, reservas das áreas comuns e finanças do condomínio em um só lugar, com comunicação automática no WhatsApp. Adeus planilha e grupo bagunçado.',
    audience: 'Síndicos, administradoras e condomínios de qualquer tamanho.',
    highlights: [
      'Moradores e unidades organizados',
      'Avisos que chegam direto no WhatsApp',
      'Reserva de churrasqueira e salão sem confusão',
      'Contas do condomínio às claras',
    ],
    features: [
      { title: 'Moradores em ordem', description: 'Unidades, moradores, veículos e pets cadastrados, com histórico de tudo.' },
      { title: 'Aviso que todo mundo vê', description: 'Comunicados, enquetes e mural, com disparo automático no WhatsApp. Sem depender do grupo.' },
      { title: 'Reservas sem briga', description: 'Áreas comuns com calendário, regras e confirmação automática. Cada um vê o que está livre.' },
      { title: 'Contas transparentes', description: 'Cobranças, inadimplência e prestação de contas claras para o morador acompanhar.' },
    ],
    customizable: [
      'A identidade do condomínio ou da administradora',
      'Regras de reserva e cobrança de cada prédio',
      'WhatsApp conectado sozinho, sem complicação',
      'Acesso separado para síndico, morador e portaria',
    ],
    metrics: [
      { value: 'Zero', label: 'planilha para manter' },
      { value: '24/7', label: 'morador se resolve sozinho' },
      { value: '1 toque', label: 'para avisar todo mundo' },
    ],
  },
]

export const getProduct = (slug?: string) => products.find((p) => p.slug === slug)
