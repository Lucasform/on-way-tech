# On Way Tech — Contexto do Projeto

## O que é
Site institucional e comercial da **On Way Tech**, empresa de tecnologia que entrega
**SaaS, serviços de IA e produtos tech** para cliente final e empresas.

A On Way Tech é a marca-mãe da família de produtos OnWay. O site apresenta e vende
três produtos SaaS personalizáveis (o cliente adquire e customiza para o próprio negócio):

1. **On Way Financial** — gestão financeira pessoal e empresarial (base: app financeiro OnWay).
2. **On Way Education** — plataforma SaaS educacional multi-tenant (base: On Education).
3. **On Way Condo** — gestão de condomínios (base: OnWay Condomínio).

Além dos produtos, oferece **serviços**: desenvolvimento sob medida, soluções de IA
(agentes, automações, integrações) e consultoria tech.

## Identidade visual
Segue a linguagem da família OnWay (dark-first, neutros slate), mas com identidade
própria de marca-mãe **premium / AI-forward**:

- **Tema:** dark-first (default escuro), tema claro opt-in via `.light`.
- **Neutros:** rampa `slate` via CSS vars (mesma estratégia do OnWay Design System).
- **Brand primário:** índigo/violeta (`brand-*`) — diferencia a marca-mãe Tech dos
  produtos (que usam azul). Tom premium, AI.
- **Accent:** ciano elétrico (`accent-*`) para destaques, gradientes e CTAs.
- **Tipografia:** sans system stack (igual DS), pesos fortes em headlines.
- **Componentes:** baseados nos padrões do OnWay Design System (Button, Card, Badge).
- Sem travessão no meio de frase (regra geral do Lucas).

## Stack (igual à família OnWay)
- **React 18 + Vite 5 + TypeScript**
- **Tailwind CSS 3** (tokens via CSS vars, dark-first)
- **react-router-dom** (multi-página)
- `clsx` + `tailwind-merge` (util `cn`)
- Build estático → hospedável em **Vercel** (ou Netlify/Railway/qualquer static host).

## Estrutura
```
src/
  components/ui/        Button, Card, Badge, Container, Section, GradientText...
  components/layout/    Header, Footer, ThemeToggle
  components/sections/  Hero, Products, Services, Features, Stats, Process, Pricing,
                        Testimonials, FAQ, CTA, LogosStrip
  data/                 products.ts, services.ts, faq.ts, testimonials.ts
  pages/                Home, ProductsPage, ProductDetail, ServicesPage, About,
                        Contact, NotFound
  lib/cn.ts
```

## Como rodar
```bash
pnpm install
pnpm dev       # localhost:5173
pnpm build     # gera dist/ estático
pnpm preview
```

## Deploy
- `vercel.json` com rewrite SPA já incluso. Importar repo na Vercel → deploy automático.
- Padrão de infra da família: GitHub (repo pessoal) + Vercel. Supabase/Railway só
  quando houver backend (este site é estático/marketing por ora).
