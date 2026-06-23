# On Way Tech — Roadmap

Status: 🟢 em construção (sessão 2026-06-23)

## Fase 0 — Base ✅
- [x] Definir contexto, stack e identidade visual
- [x] Scaffold Vite + React + TS + Tailwind (dark-first, tokens OnWay)
- [x] Config: tailwind, postcss, tsconfig, vite, vercel.json, .gitignore

## Fase 1 — Design system local ✅
- [x] `cn` util, tokens CSS (brand índigo/violeta + accent ciano)
- [x] UI primitives: Button, Card, Badge, Container, Section, GradientText, Icon
- [x] ThemeToggle (dark/light)

## Fase 2 — Layout ✅
- [x] Header com nav + CTA + menu mobile
- [x] Footer completo (links, produtos, contato, social)

## Fase 3 — Home (landing) ✅
- [x] Hero com gradiente + CTA
- [x] LogosStrip / prova social
- [x] Products (3 produtos personalizáveis)
- [x] Services (dev, IA, consultoria)
- [x] Features / diferenciais
- [x] Stats / números
- [x] Process (como trabalhamos)
- [x] Pricing (planos personalizáveis)
- [x] Testimonials
- [x] FAQ
- [x] CTA final

## Fase 4 — Páginas internas ✅
- [x] /produtos (catálogo)
- [x] /produtos/:slug (detalhe de cada produto)
- [x] /servicos
- [x] /sobre
- [x] /contato (formulário funcional)
- [x] 404

## Fase 5 — Repaginação visual + copy ✅ (2026-06-23)
- [x] Nova paleta: brand violeta + accent coral quente (gradiente "pôr do sol")
- [x] Neutros aquecidos (dark "ameixa" / light off-white quente)
- [x] Raio mais arredondado (acolhedor), botões rounded-xl
- [x] Logo novo (squircle gradiente + caminho ascendente até o ponto luminoso) + favicon
- [x] Copy reescrita em todo o site para linguagem humana (não só tech), via skill copywriter
- [x] Skills criadas: `copywriter` e `web-designer` em ~/.claude/skills

## Fase 6 — Polish 🟡 (refinamentos futuros)
- [ ] Animações de scroll (framer-motion) — opcional
- [ ] Imagens/ilustrações reais (hoje: gradientes + mock UI)
- [ ] SEO: meta tags por página, sitemap, og-image
- [ ] Analytics (Vercel Analytics)
- [ ] Fonte display com personalidade (ex.: Sora / Plus Jakarta) — opcional
- [ ] Blog / conteúdo (opcional)

---

## ⚠️ Preciso do Lucas (fornecer depois)
1. **Domínio** — qual domínio? (ex.: onwaytech.com.br / onway.tech)
2. **Hospedagem** — confirmar Vercel (padrão da família) ou outro.
3. **Repo GitHub** — criar `on-way-tech` no GitHub pessoal e dar push? (posso fazer com `gh`).
4. **Contato real** — e-mail/WhatsApp/telefone oficiais para o footer e form
   (hoje placeholder: contato@onway.tech).
5. **Formulário de contato** — para virar funcional de verdade (enviar e-mail/lead),
   definir backend: Supabase (edge function + tabela leads) ou serviço tipo Formspree/Resend.
   Hoje o form valida e dá feedback visual, mas não persiste.
6. **Conteúdo final** — textos institucionais reais (missão, time, casos) se quiser
   ajustar o copy gerado.
7. **Logos de clientes** reais para a faixa de prova social (hoje placeholders).
8. **Preços reais** dos planos (hoje valores ilustrativos "a partir de").

## Notas
- Build é estático: roda em qualquer host. SPA rewrite já no `vercel.json`.
- Sem travessão no meio de frase em todo o copy.
