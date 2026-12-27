# CLAUDE.md — nebraska-pituca

Site institucional da **Pituca** (Nebraska Plásticos, fábrica brasileira de mamadeiras/chupetas desde 1970, Ipiranga-SP).
**Idioma do projeto e das respostas: português do Brasil.** Dono: Bruno.

## Stack (exata — não adicionar dependências sem pedir)
- Next.js **16.4.6** (App Router, Turbopack) + React **19.3.0** + TypeScript 5
- Tailwind **v4** (tokens em `@theme` no `app/globals.css`; sem tailwind.config)
- shadcn + **@base-ui/react** (usar prop `render`, **NUNCA `asChild`**)
- `motion` (motion/react) — **sem GSAP**; lucide-react + react-icons (`react-icons/fa`)
- next-themes (`attribute="class"`, claro/escuro); fontes next/font/google self-hosted: **Fredoka** (headings) + **Nunito Sans** (corpo)

## Comandos
- `npm run dev` · `npx tsc --noEmit` · `npm run lint`
- `npm run build` → **export estático em `out/`** (11 rotas; deploy alvo: nginx no sites-1)
- Preview local: `npx serve out -l 3005` → http://localhost:3005 (checar se já não há um rodando)
- Next 16 difere do treinamento: consultar `node_modules/next/dist/docs` antes de usar API nova (`priority` deprecado → `preload`; não combinar `preload`+`priority`). Ver `AGENTS.md`.

## Rotas (app/)
- `/` (`app/page.tsx`): hero CSS animate-in → fases → mais vendidos → intro → diferenciais → stats → depoimentos/selos → Instagram → CTA
- `/produtos/` + âncoras `#mamadeiras #chupetas #mordedores #copos-e-pratos` · `/sobre/` · `/faq/` (+`#guia-idades`) · `/contato/` · `not-found.tsx` (404)
- `app/layout.tsx`: skip-link + `<main id="conteudo">` + JSON-LD Organization · `sitemap.ts` · `robots.ts` · `icon.png`/`apple-icon.png` (redondos)

## Componentes
- Raiz: `Navbar` (foco contido no menu mobile), `Footer` (navy fixo → textos `text-white`, nunca token adaptável), `AnnouncementBar` (estático ≥lg, rotação+pausa <lg), `HomeShowcase` (Reveal/StatValue/HeroShowcase), `Testimonials` (gate: array vazio → só selos), `ProductCard`, `ContactCard`, `ButtonDefault`, `dark-mode`
- `components/ui/`: button, accordion, dropdown-menu, navbar-menu (base-ui)

## Fontes únicas de dados (nunca hardcodar nas páginas)
- `lib/site.ts`: SITE_URL, WHATSAPP_URL, PHONE_*, EMAIL, ADDRESS/MAPS/HOURS, INSTAGRAM_URL, FACEBOOK_URL (null=oculto), REVENDA_MESSAGE, DUVIDA_MESSAGE, `whatsappLink(msg)`
- `lib/products.ts`: 14 produtos, IDADE_CHIPS (hex fixos intencionais), `whatsappProductLink(nome)`
- `lib/testimonials.ts`: **vazio de propósito** = gate de publicação (só depoimentos reais do dono)
- `lib/selos.ts`: SELOS (anvisa/inmetro/bpa) · `lib/utils.ts`: `cn`, `PITUCA_EASE`, `TEXT_LINK_CLASSES`

## Regras de arquitetura (não violar)
1. **Export estático**: nada de API routes/SSR/headers; `images.unoptimized`; `trailingSlash`.
2. Paleta da marca (tokens `pituca-*` no globals.css): céu #35AEEB, royal #2E7FD8 (AA #256FC1), marinho #143F8C, vermelho #E23B22, amarelo #FFC31F. Typo **"secundary" NUNCA renomear** (alias `--color-pituca-secondary` existe p/ código novo).
3. Dark: `--pituca-background-white`→#0F3161, `--pituca-white`→#123468; `pituca-navy` é FIXO. Nunca usar token de fundo como cor de texto (`dark:text-pituca-background-white` é bug). Contraste AA medido nos 2 temas (auditoria 25/12: 0 reprovas).
4. **Above-the-fold NUNCA usa Reveal/motion** — usar CSS `motion-safe:animate-in … fill-mode-backwards` (pinta antes da hidratação). Reveal (below-fold) sempre com alvos definidos p/ reduced-motion.
5. Foco: `focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2` (sem opacidade). Exceções: pílulas hero produtos `ring-[#0B2A52]`; footer `ring-pituca-secundary`+`ring-offset-pituca-navy`.
6. Hover do CTA amarelo: `hover:bg-[color-mix(in_oklch,var(--secondary),var(--secondary-foreground)_8%)]`.
7. **Não inventar fatos/depoimentos/logos/fotos.** Fatos confirmados: 1970, Ipiranga, 2.500 m², Anvisa, Inmetro, BPA-free, "princípios de" ISO 9001/5S. FAQ mantém "consulte o pediatra".
8. Decisões fechadas (não reverter): paleta, Fredoka/Nunito, contato por canais diretos (sem formulário), export estático, claro/escuro, sem GSAP.

## Orquestração multi-agente (ambiente cexai / N07)
- Padrão: células paralelas no MESMO checkout com **propriedade disjunta de arquivos**; agentes **NUNCA usam git** (o orquestrador commita); **caminhos absolutos sempre** (CWD herdado pode ser share de rede instável); ferramentas de QA **fora do repo** (scratchpad, ex.: Playwright em `%TEMP%\claude\pituca-qa-*`); sem npm install no repo.
- Guardiões permanentes (relançar como subagentes de auditoria): **UI**, **UX**, **SEO**, **Arquitetura** (consultor; mantém `docs/arquitetura.md`), **Temas/Contraste** (mede contraste real nos 2 temas), **Responsividade** (30 combinações viewport×página).
- Contrato de operação autônoma: **`docs/mandato.md`** (o que pode sem perguntar, o que não pode, pontos de plugue, backlog). Copy canônico: `docs/copy-deck.md`. Diagramas: `docs/arquitetura.md` (Mermaid).
- Commits: `Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>`; rodar `/simplify` antes de commit de código. **Nunca push** sem o Bruno (só credencial Buenohy na máquina).

## O que já foi concluído (até 27/12/2026)
- 11 commits na branch `feat/site-completo` (árvore limpa): tema da marca, navbar/hero, catálogo (14 produtos), contato/FAQ, footer, internas, ícone redondo, copy deck, onda de qualidade (fix 28 arquivos), docs.
- Build verde (tsc/lint/build), 0 reprovas de contraste nos 2 temas (429 pares/tema), foco mobile corrigido, reduced-motion ok, JSON-LD, sitemap/robots, skip-link, gate de depoimentos.

## Próximos passos / pendências (backlog do mandato)
- **3**: stub `lib/retailers.ts` + `public/varejo/` · **4**: performance fase 2 (migrar Reveal below-fold p/ CSS; ~963 KB hidratam hoje) · **5**: seção "Onde encontrar" sem logos de terceiros · **7**: acento amarelo no hero de /produtos e na 404, helper de metadata OG, re-sync `docs/arquitetura.md` · **8**: re-QA completo.
- **Aguardando o dono**: depoimentos reais; direitos das fotos (`docs/FONTES-fotos-produtos.md`) + fotos p/ 3 produtos em SVG; confirmar WhatsApp (11) 4506-9199, horário, endereço completo, domínio (SITE_URL), URL do Facebook, grafia "Acint", claims anticólica/ortodôntica; validação jurídica dos selos; decisão de push/deploy.
