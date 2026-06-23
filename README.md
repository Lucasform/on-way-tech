# On Way Tech — Site

Site institucional e comercial da **On Way Tech**: SaaS personalizável, soluções de IA
e produtos digitais sob medida.

Construído em React + Vite + TypeScript + Tailwind, dark-first, seguindo a linguagem
visual da família OnWay (índigo/violeta + ciano).

## Rodar localmente
```bash
pnpm install     # ou npm install
pnpm dev         # http://localhost:5173
```

## Build de produção
```bash
pnpm build       # gera dist/ estático
pnpm preview     # serve o build localmente
```

## Deploy (Vercel)
1. `git init && git add . && git commit -m "init"` e suba para um repo no GitHub.
2. Importe o repo na Vercel. Framework: **Vite**. Build: `npm run build`. Output: `dist`.
3. O `vercel.json` já cuida do rewrite de SPA.

Roda igualmente bem em Netlify, Railway ou qualquer host de estáticos.

## Estrutura
- `src/components/ui` — primitivos (Button, Card, Badge, icons, Logo).
- `src/components/layout` — Header, Footer, ThemeToggle, PageHero.
- `src/components/sections` — blocos da landing.
- `src/pages` — páginas roteadas.
- `src/data` — conteúdo (produtos, serviços, FAQ, planos).

## Próximos passos
Ver `ROADMAP.md` (seção "Preciso do Lucas") e `CONTEXTO.md`.
