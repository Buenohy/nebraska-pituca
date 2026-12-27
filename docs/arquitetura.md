# Arquitetura — site Pituca (nebraska-pituca)

> Documento vivo mantido pelo consultor de arquitetura (mandato: `docs/mandato.md`).
> Gerado em 25/12/2026 a partir da leitura integral do código; re-sincronizado em
> 27/12/2026 após a onda dos itens 3-5 e 7 do backlog. Ao mudar estrutura,
> rotas, tokens ou pontos de plugue, atualize este arquivo junto.

## 1. Visão geral

Site institucional da **Pituca** ("Coisa de criança.®"), marca de mamadeiras, chupetas e
acessórios de bebê da **Nebraska** (Ipiranga, São Paulo, desde 1970). É um **Next.js 16.4.6
(App Router) + React 19 + TypeScript**, estilizado com **Tailwind CSS v4** (tokens em
`@theme`), componentes **shadcn sobre @base-ui/react** (composição via prop `render`),
animações **motion/react** e tema claro/escuro via **next-themes**. O build é **export
estático** (`output: 'export'` → pasta `out/`) servido por **nginx no sites-1** — não há
servidor Node em produção, nem formulários: todo CTA converte para **WhatsApp** (`wa.me`).
Estado atual: 5 rotas + 404 prontas, copy aplicado do `docs/copy-deck.md`, build verde
(27/12); a Home anima por CSS puro (`ANIMATE_IN_CLASSES`) e ganhou a seção "Onde
encontrar" com gate de varejistas; faltam os "pontos de plugue" que dependem do dono
(seção 7).

## 2. Mapa do site

5 rotas estáticas + 404. Com `trailingSlash: true`, cada rota vira `pasta/index.html`
no export. `/produtos/` tem 5 âncoras de categoria (ids gerados por `categoriaId()` em
`lib/products.ts:227-237`), usadas pelos cards "Para cada fase" da Home e pelo Footer.

```mermaid
graph TD
    RAIZ["app/layout.tsx — layout raiz"] --> HOME["/ — Home — app/page.tsx"]
    RAIZ --> PROD["/produtos/ — catálogo — app/produtos/page.tsx"]
    RAIZ --> SOBRE["/sobre/ — história — app/sobre/page.tsx"]
    RAIZ --> FAQ["/faq/ — perguntas + guia por idade — app/faq/page.tsx"]
    RAIZ --> CONTATO["/contato/ — canais + mapa — app/contato/page.tsx"]
    RAIZ --> NF["404 — app/not-found.tsx"]

    PROD --> A1["#mamadeiras"]
    PROD --> A2["#chupetas"]
    PROD --> A3["#mordedores"]
    PROD --> A4["#copos-e-pratos"]
    PROD --> A5["#acessorios"]

    HOME -. "cards Para cada fase" .-> A1
    HOME -. "cards Para cada fase" .-> A3
    HOME -. "cards Para cada fase" .-> A4
    FOOTER["components/Footer.tsx — coluna Produtos"] -.-> A1
    FOOTER -.-> A2
    FOOTER -.-> A3
    FOOTER -.-> A4
    FOOTER -.-> A5
```

Rotas de metadados (também estáticas, com `export const dynamic = 'force-static'`):
`app/sitemap.ts` → `/sitemap.xml` (URLs com barra final, `lastModified` fixo em
27/12/2026 — atualizar a cada publicação real) e `app/robots.ts` → `/robots.txt`.
Ícones: `app/icon.png` (favicon redondo) e `app/apple-icon.png` (convenção do App Router,
sem referência manual no layout).

## 3. Árvore de componentes

### 3.1 Layout raiz (envolve todas as páginas)

```mermaid
graph TD
    RL["RootLayout — app/layout.tsx<br/>fontes Fredoka + Nunito Sans via next/font"] --> TP["ThemeProvider — components/theme-provider.tsx<br/>next-themes, attribute=class, defaultTheme=system"]
    TP --> AB["AnnouncementBar — components/AnnouncementBar.tsx<br/>client: faixa fixa h-9, 3 mensagens rotativas"]
    TP --> NB["Navbar — components/Navbar.tsx<br/>client: fixa em top-9, glass, menu mobile"]
    TP --> MAIN["main — página ativa (children)"]
    TP --> FT["Footer — components/Footer.tsx<br/>server: marinho, 4 colunas + revendedor + selos"]

    NB --> NL["NavbarLink / MobileNavLink — components/ui/navbar-menu.tsx<br/>underline animado com layoutId"]
    NB --> MT["ModeToggle — components/dark-mode.tsx"]
    MT --> DD["DropdownMenu — components/ui/dropdown-menu.tsx<br/>base-ui Menu"]
    MT --> BT["Button — components/ui/button.tsx<br/>base-ui Button + cva"]
```

Cabeçalho fixo = AnnouncementBar (2.25rem) + Navbar (4rem) = `--pituca-header-h: 6.25rem`
(`app/globals.css:75`). Três lugares codificam essa geometria e precisam mudar juntos:
o `h-9` da barra, o `top-9` + `h-16` da Navbar e a variável CSS (páginas internas usam
`pt-28`/`pt-36` e âncoras usam `scroll-mt-28` para compensar).

### 3.2 Home (`app/page.tsx`)

```mermaid
graph TD
    H["Home — app/page.tsx<br/>seções entram com ANIMATE_IN_CLASSES (CSS puro; o Reveal foi removido 27/12)"] --> HERO["seção hero produto-herói"]
    HERO --> HS["HeroShowcase — components/HomeShowcase.tsx<br/>foto em círculo flutuando + selo Desde 1970 orbitando"]
    HERO --> BD1["ButtonDefault — components/ButtonDefault.tsx<br/>CTAs Ver produtos / Falar com a gente"]
    BD1 --> UB["Button — components/ui/button.tsx"]

    H --> FASES["seção Para cada fase — 3 cards-link<br/>para as âncoras de /produtos/ (no próprio page.tsx)"]
    H --> INTRO["seção introdução (texto do copy deck)"]
    H --> DIF["seção diferenciais — 3 itens + Image sobre-01.jpg"]
    H --> ST["seção estatísticas — 4 cartões"]
    ST --> SV["StatValue — components/HomeShowcase.tsx<br/>contagem animada 1900→1970 e 0→2.500 m²"]
    H --> DEP["Testimonials — components/Testimonials.tsx<br/>3 depoimentos + aside com selos"]
    DEP --> LT["lib/testimonials.ts (gate: array vazio = só os selos aparecem)"]
    H --> ONDE["seção Onde encontrar — texto + CTA revendedor (wa.me)<br/>+ linha do lojista; logos só via gate"]
    ONDE --> RET1["lib/retailers.ts (gate: array vazio = sem logos)"]
    H --> IG["strip Instagram — 5 fotos de public/produtos<br/>links para INSTAGRAM_URL (no próprio page.tsx)"]
    H --> CTAF["CTA final — ButtonDefault x2"]
```

Convenções dos componentes:

| Componente | Arquivo | Tipo | Observação |
|---|---|---|---|
| AnnouncementBar | `components/AnnouncementBar.tsx` | client | pausa no hover/focus e com `prefers-reduced-motion` |
| Navbar | `components/Navbar.tsx` | client | Esc fecha o painel mobile e devolve foco; trava scroll aberto |
| Footer | `components/Footer.tsx` | server | único lugar que lê `FACEBOOK_URL` (null = link oculto) |
| HomeShowcase (StatValue/HeroShowcase) | `components/HomeShowcase.tsx` | client | respeitam `useReducedMotion`; o `Reveal` foi removido 27/12 (Home anima por CSS) |
| Testimonials | `components/Testimonials.tsx` | server | selos em `public/selos/` são badges próprios, não logos oficiais dos órgãos |
| ProductCard | `components/ProductCard.tsx` | client | chips `IDADE_CHIPS`, badges `mais-vendido`/`novo`, crossfade se `img2` |
| ContactCard | `components/ContactCard.tsx` | client | sem `href` = informativo; `highlight` = amarelo fixo nos 2 temas |
| ButtonDefault | `components/ButtonDefault.tsx` | server | como link: SEMPRE `render={<Link href=... />}` (nunca `<Link><Button>`); `nativeButton` vira `false` sozinho |
| ui/accordion | `components/ui/accordion.tsx` | client | base-ui Accordion; usado com `hiddenUntilFound` no FAQ |
| ui/button, ui/dropdown-menu, ui/navbar-menu | `components/ui/*` | misto | camada shadcn/base-ui; `ui/button` define as variantes cva |

## 4. Fluxo de dados

Não há banco nem API: **`lib/site.ts` e `lib/products.ts` são as fontes únicas**
(mais `lib/testimonials.ts` para os depoimentos). Páginas e componentes só importam
daí — nunca duplicar contato, URL ou catálogo em outro arquivo.

```mermaid
graph LR
    subgraph FONTES["Fontes únicas (lib/)"]
        SITE["lib/site.ts<br/>SITE_URL, WHATSAPP_URL, PHONE, EMAIL,<br/>ADDRESS, MAPS, HOURS, INSTAGRAM, FACEBOOK,<br/>whatsappLink(mensagem)"]
        PRODS["lib/products.ts<br/>products, categorias, categoriaIntros,<br/>categoriaId, IDADE_CHIPS,<br/>whatsappLink(nomeProduto)"]
        TESTS["lib/testimonials.ts<br/>vazio de propósito (gate de publicação)"]
        RET["lib/retailers.ts<br/>vazio de propósito (gate das logos de varejistas)"]
        MET["lib/metadata.ts<br/>pageMetadata() — bloco OG/Twitter<br/>de produtos, sobre, faq e contato"]
        UTILS["lib/utils.ts<br/>cn + PITUCA_EASE +<br/>TEXT_LINK_CLASSES + ANIMATE_IN_CLASSES"]
    end

    PRODS -->|"importa whatsappLink de site"| SITE

    SITE --> LY["app/layout.tsx — metadataBase, OG"]
    SITE --> SM["app/sitemap.ts e app/robots.ts"]
    SITE --> FT["components/Footer.tsx<br/>contatos + mensagem de revenda pré-preenchida"]
    SITE --> CT["app/contato/page.tsx → ContactCard<br/>PHONE, EMAIL, HOURS, ADDRESS, MAPS_EMBED_URL"]
    SITE --> FQ["app/faq/page.tsx<br/>WHATSAPP_URL, EMAIL nos cartões finais"]
    SITE --> HM["app/page.tsx — INSTAGRAM_URL no strip;<br/>REVENDEDOR/REVENDA na seção Onde encontrar"]
    RET --> HM
    MET --> PP
    MET --> FQ
    MET --> CT

    PRODS --> PP["app/produtos/page.tsx<br/>categorias, intros, âncoras, fecho WhatsApp"]
    PP --> PC["components/ProductCard.tsx"]
    PRODS -->|"IDADE_CHIPS (cores dos chips)"| FQ
    PRODS -->|"whatsappLink('nome do produto')"| PC
    TESTS --> TS["components/Testimonials.tsx"]
```

As **mensagens pré-preenchidas do wa.me** (urlencoded por `whatsappLink` de
`lib/site.ts:30-33`):

| Origem | Mensagem |
|---|---|
| `lib/products.ts` sem produto (fecho do catálogo) | "Olá! Vim pelo site da Pituca e quero saber mais sobre os produtos." |
| `lib/products.ts` com produto (ProductCard) | "Olá! Vim pelo site da Pituca e quero saber mais sobre: {nome}" — o dois-pontos evita problema de gênero |
| `lib/site.ts` → `REVENDA_MESSAGE` (Footer, /faq, /contato e linha do lojista na Home) | "Olá! Tenho interesse em revender os produtos Pituca." |
| `lib/site.ts` → `DUVIDA_MESSAGE` (Footer, /faq e /contato) | "Olá! Vim pelo site da Pituca e quero tirar uma dúvida." |
| `lib/site.ts` → `REVENDEDOR_MESSAGE` (CTA da seção Onde encontrar, Home) | "Olá! Vim pelo site da Pituca e quero encontrar um revendedor perto de mim." |

⚠️ Existem **duas funções `whatsappLink`**: a de `lib/site.ts` recebe a **mensagem
pronta**; a de `lib/products.ts` recebe o **nome do produto** e monta a mensagem
(mantida por compatibilidade de assinatura). Confira o import antes de usar.

O FAQ ainda gera **JSON-LD `FAQPage`** (`app/faq/page.tsx:148-169`) a partir do mesmo
array `FAQ_ITEMS` — pergunta/resposta mudou, o JSON-LD atualiza junto sozinho.

## 5. Design system

### 5.1 Tokens de marca (`app/globals.css`, `@theme inline` + `:root`/`.dark`)

Classes utilitárias `bg-pituca-*` / `text-pituca-*`; o hex muda por tema via variável.

| Token (classe `pituca-*`) | Claro | Escuro | Uso |
|---|---|---|---|
| `primary` | `#143F8C` | `#8FC6F2` | títulos e texto forte (marinho; 9,0:1 sobre o fundo claro) |
| `secundary` ⚠️ | `#FFC31F` | `#FFC31F` | amarelo da marca — CTA secundário, ícones, underline ativo |
| `tertiary` | `#56677A` | `#A8BAD0` | corpo de texto |
| `quaternary` | `#0B2A52` | `#C6E3F9` | texto de apoio forte / marinho profundo |
| `background-white` | `#EAF6FE` | `#0F3161` | fundo claro oficial / seções |
| `white` | `#FFFFFF` | `#123468` | superfície de card (no escuro vira azul profundo) |
| `red` | `#E23B22` | `#F4705B` | vermelho do logo — acento pontual (nunca fundo de texto branco: reprova AA) |
| `sky` | `#35AEEB` | `#35AEEB` | azul-céu do logo — destaques/hero |
| `navy` | `#143F8C` | `#143F8C` (fixo) | superfícies de marca que NÃO mudam no dark (footer, AnnouncementBar) |
| `bg-pituca-gradient` (utility) | radial céu `#5BC5F2→#149CDF` | radial marinho | gradiente da marca |

> ### ⚠️ AVISO — o typo "secundary" é INTENCIONAL
> O token se chama `--pituca-secundary` (e não "secondary") desde a fundação e está
> espalhado por todo o código (`text-pituca-secundary`, `bg-pituca-secundary`…).
> **NUNCA renomear** — quebraria dezenas de classes silenciosamente (CSS não dá erro
> de compilação). Se incomodar em código novo, crie um **alias** apontando para a
> mesma variável; o nome original fica.

Tema shadcn em paralelo (mesmo arquivo): `--primary` é o **royal interativo**
`#256FC1` (claro) / `#4D9FE6` (escuro) — o royal puro do logo `#2E7FD8` reprova AA com
rótulo branco e só aparece em gradientes/ring. `--secondary` = amarelo `#FFC31F` com
foreground marinho. `--radius: 0.625rem` com escala derivada até `rounded-4xl`
(usado nos cards grandes). `--pituca-header-h: 6.25rem` = altura do cabeçalho fixo.
Hex **fixos** (iguais nos 2 temas) aparecem de propósito nos chips de idade, pills da
timeline e heros com fundo céu — pares AA conferidos nos comentários do código.

### 5.2 Tipografia

| Papel | Fonte | Como entra |
|---|---|---|
| Display / headings | **Fredoka** (variável) | `next/font` em `app/layout.tsx` → `--font-fredoka` → `--font-heading`; `@layer base` aplica `font-heading font-medium` em `h1,h2,h3` e `h1` ganha `font-semibold tracking-tight` |
| Corpo | **Nunito Sans** (variável) | `--font-nunito` → `--font-sans`, aplicada no `html` |

Classes explícitas (ex.: `font-bold`) vencem a base — as páginas internas usam
`font-heading font-bold` nos H1/H2 por cima da fundação.

### 5.3 Movimento

- **`PITUCA_EASE = [0.22, 1, 0.36, 1]`** (`lib/utils.ts:4`) — easing padrão de todas as
  animações motion/react (StatValue, HeroShowcase, cards, Navbar, AnnouncementBar).
  No CSS do acordeão aparece como `cubic-bezier(0.22,1,0.36,1)` — manter em sincronia.
- Entrada de seção (padrão do FAQ, desde 27/12 em toda a Home): **`ANIMATE_IN_CLASSES`**
  (`lib/utils.ts`) — tw-animate-css puro, pinta antes da hidratação; o atraso
  escalonado vai em `style={{ animationDelay }}` (por isso o `fill-mode-backwards`).
- Todo componente animado respeita `prefers-reduced-motion` (hook `useReducedMotion`
  ou variantes `motion-safe:`/`motion-reduce:`).
- Decisão do dono: **sem GSAP nem dependência pesada nova**.

## 6. Pipeline de build e deploy

```mermaid
graph LR
    SRC["código-fonte<br/>app/ + components/ + lib/ + public/"] --> BUILD["next build<br/>Turbopack + @tailwindcss/turbopack"]
    BUILD --> EXP["output: 'export'<br/>gera a pasta out/"]
    EXP --> OUT["out/ — HTML estático + assets _next/<br/>trailingSlash: true → cada rota vira pasta/index.html<br/>404.html, sitemap.xml, robots.txt"]
    OUT --> DEPLOY["cópia/rsync para o servidor"]
    DEPLOY --> NGINX["nginx — sites-1"]
    NGINX --> TF["try_files resolve /rota/ → /rota/index.html"]
    NGINX --> EP["error_page 404 → /404.html"]
```

Decisões registradas em `next.config.ts`:

- `output: 'export'` — site 100% estático; **nada de Server Actions, API routes ou
  renderização dinâmica**. Rotas dinâmicas exigiriam `generateStaticParams()` (a rota
  `[slug]` de produto foi removida por isso — catálogo é página única com âncoras).
- `trailingSlash: true` — URLs nginx-friendly (`/produtos/`).
- `images.unoptimized: true` — sem servidor de otimização; `next/image` vira `<img>`
  direto, então **o peso dos arquivos em `public/` é o peso final** (item 4 do backlog).
- `cacheComponents`/PPR removidos: incompatíveis com export no Next 16.4.6.
- `sitemap.ts`/`robots.ts` com `dynamic = 'force-static'` para serem pré-renderizados.

Publicação (resumo; passos na seção 8.5): `npm run build` → conferir `out/` → enviar ao
sites-1. **Push/publicar é decisão do dono** (mandato).

## 7. Pontos de plugue (o que o dono ainda vai fornecer)

Estrutura pronta; troca em **um lugar só**. Linhas conferidas em 25/12/2026:

| O que falta | Arquivo:linha exata | Como plugar |
|---|---|---|
| Domínio definitivo | `lib/site.ts:9` → `SITE_URL` | trocar `'https://pituca.com.br'` (hoje TODO); propaga para metadata, sitemap e robots |
| Horário de atendimento | `lib/site.ts:22` → `HOURS_DISPLAY` | trocar a string; ver recibo 8.4 (o texto do FAQ/descriptions repete o horário) |
| Página do Facebook | `lib/site.ts:27` → `FACEBOOK_URL` | trocar `null` pela URL; **null = o link não aparece no footer** (`Footer.tsx:212-225`) |
| Fotos oficiais dos produtos | `public/produtos/<slug>.<ext>` | substituir mantendo o MESMO nome de arquivo; origens provisórias em `docs/FONTES-fotos-produtos.md` (11 fotos de varejo a validar + 3 SVGs placeholder) |
| Depoimentos reais autorizados | `lib/testimonials.ts:18-37` (TODO nas linhas 4-6) | troca 1 para 1 no array; NUNCA publicar os placeholders como clientes reais |
| Logos de varejistas (se confirmado) | `lib/retailers.ts` → `retailers` + `public/varejo/` | stub criado 27/12 — gate: array vazio = a seção "Onde encontrar" fica sem a faixa de logos; adicionar `{ name, logo }` por varejista autorizado |
| Endereço completo + pino do mapa | `lib/site.ts:17` → `ADDRESS_DISPLAY` e `lib/site.ts:19-20` → `MAPS_EMBED_URL` (e `:18` `MAPS_URL`) | hoje aponta para o bairro Ipiranga genérico |

Outros aguardando o dono (lista viva em `docs/mandato.md`, seção "Aguardando o dono"):
confirmar WhatsApp no (11) 4506-9199, grafia "Acint", SKU "Chupeta Tamanho 2" e
"marca NEBRASKA" vs "empresa NEBRASKA" no footer.

## 8. Receitas do dono

### 8.1 Adicionar um produto novo
1. Coloque a foto em `public/produtos/<slug>.jpg` (fundo branco, quadrada ~800px).
2. Em `lib/products.ts`, copie um bloco `{ ... },` dentro do array `products` (linha 70
   em diante) e ajuste: `slug` (= nome do arquivo da foto), `nome`, `categoria` (uma das
   5 de `categorias`, copiada igual), `descricao` (1-2 frases **na voz do
   `docs/copy-deck.md`**), `img`, e opcionais `img2`/`idade`/`badge`.
3. Registre a origem da foto em `docs/FONTES-fotos-produtos.md`.
4. `npm run build` e publique (8.5). O card entra sozinho na seção da categoria.

### 8.2 Trocar/adicionar foto de produto
- **Trocar:** substitua o arquivo em `public/produtos/` mantendo o mesmo nome — nada de
  código. (Se mudar a extensão, ajuste o campo `img` do produto em `lib/products.ts`.)
- **Segunda foto (crossfade no hover):** salve o outro ângulo e preencha `img2` no
  produto. Só preencha se o arquivo existir.
- Fotos também usadas fora do catálogo: o hero da Home (prop `img` do `HeroShowcase`)
  e o strip do Instagram (const `INSTAGRAM_FOTOS`), ambos em `app/page.tsx`,
  referenciam esses mesmos arquivos pelo caminho.

### 8.3 Preencher o Facebook
Em `lib/site.ts:27`, troque `null` por `'https://www.facebook.com/suapagina'`.
O link aparece automaticamente no footer ao lado do Instagram. Rebuild + publicar.

### 8.4 Trocar horário de atendimento
1. `lib/site.ts:22` → `HOURS_DISPLAY` (alimenta Footer e o cartão de /contato).
2. O horário também está **escrito no texto** (veio do copy deck): resposta "sac" do FAQ
   (`app/faq/page.tsx:107`) e descriptions de metadata de /contato (`app/contato/page.tsx:18`).
   Atualize junto para não divergir.

### 8.5 Publicar
1. `npm run build` (gera `out/` já com `trailingSlash` e 404.html).
2. Conferência rápida: abrir `out/index.html`, `out/produtos/index.html`.
3. Enviar `out/` para o **sites-1** via rsync (espelhando, para remover arquivos
   órfãos) no diretório servido pelo nginx. Credenciais/caminho: com o dono — **o
   gerente não publica sem o dono** (mandato).
4. Se mudou conteúdo de verdade, atualize `LAST_MODIFIED` em `app/sitemap.ts:11`.

## 9. Histórico (log de commits, mais recente primeiro)

| Commit | O que fez | Contexto |
|---|---|---|
| `0a66099` | fix: mapa de /contato preenche o cartão + card Endereço centrado | Pedido do dono 27/12; iframe passa a `h-full`+`min-h`, bg do wrapper sem clarão no escuro; CDP mediu 0 overflow em 7 larguras × 5 páginas |
| `6d630a4` | feat: pageMetadata unifica OG/Twitter + acento amarelo em /produtos e na 404 | Item 7; `lib/metadata.ts` vira fonte única do bloco repetido nas 4 páginas internas |
| `29b2579` | feat: home anima em CSS puro (sai o Reveal) + seção "Onde encontrar" com gate | Itens 3, 4 e 5; `ANIMATE_IN_CLASSES`, `lib/retailers.ts` (gate), `REVENDEDOR_MESSAGE`; 15 fronteiras de cliente a menos |
| `ff67fee` | feat: CLAUDE.md com o contexto do projeto | Contexto permanente do repo para os agentes |
| `8757a1a` | docs: arquitetura.md do consultor + mandato pós-onda 2b | Nasce este documento |
| `0cf5536` | fix: onda de qualidade das 6 auditorias | AA nos 2 temas (0 reprovas), a11y, SEO e perf — 4 P0 + 12 P1 + 16 P2 |
| `975b1f2` | docs: copy deck da marca + mandato de operação autônoma | Formaliza a voz da marca (`docs/copy-deck.md`) e as regras do gerente/células (`docs/mandato.md`) |
| `f416643` | feat: ícone redondo (máscara alpha por pixel) + apple-icon dedicado | `app/icon.png` e `app/apple-icon.png` pela convenção do App Router |
| `8a4248b` | feat: páginas internas no padrão novo | Catálogo premium (/produtos), guia de bicos por idade (/faq), timeline (/sobre) e aplicação do copy deck |
| `cd6a4d1` | feat: fundação visual nova | Fredoka/Nunito, hero produto-herói (HeroShowcase), AnnouncementBar, Testimonials, mega-footer |
| `9cb83c6` | fix: base-ui render prop no theme toggle + ajustes | PITUCA_EASE compartilhado em `lib/utils.ts`, rodapé marinho, lint de hooks |
| `69ff9bb` | feat: contato com channel cards + FAQ real | Acordeão acessível (base-ui) e JSON-LD FAQPage |
| `7bd2193` | feat: catálogo /produtos com SKUs reais | Fotos reais, CTA WhatsApp por produto; removida a rota vazia `[slug]` (incompatível com export sem generateStaticParams) |
| `e76f15e` | feat: navbar glass responsiva + hero com carrossel + sobre redesign | O carrossel embla foi **removido depois** — hoje o hero é o HomeShowcase |
| `235ebcd` | feat: tema da marca a partir do logo oficial | Paleta em `@theme`, dark mode, SEO base e export estático |
| `36cea90` | feat: refactor do layout do footer | Primeiro passo do footer atual |

## 10. Regras do projeto (resumo de `docs/mandato.md` — ler o original antes de agir)

**Pode sem perguntar:** melhorias locais na branch `feat/site-completo` com commits
pequenos e lógicos (**nunca push**); placeholders estruturados com `TODO:` visível;
refactors seguros, otimização de imagem/performance, acessibilidade e correções de QA.

**NUNCA (registrar em "Aguardando o dono" e seguir com o resto):**
- Push, publicar, mexer em DNS/infra.
- **Inventar fatos** sobre a marca, depoimentos apresentados como reais, logos/parcerias
  de terceiros ou fotos com direitos não validados. Fatos permitidos são só os do
  cabeçalho do `docs/copy-deck.md` (1970, 2.500 m², Anvisa, Inmetro, BPA-free,
  ISO 9001/5S, contatos, Nebraska, tagline registrada).
- **Renomear `secundary`** (seção 5 — alias permitido só para código novo).
- Reverter decisões do dono: paleta do logo, tipografia Fredoka/Nunito, contato por
  canais diretos (sem formulário), export estático para o sites-1, sem GSAP nem
  dependência pesada nova.

**Operação:** o dono (Bruno) decide o QUÊ; o gerente (orquestrador N07) decide COMO e
QUANDO dentro do mandato, com guardiões permanentes de UI, UX, SEO e Arquitetura (este
documento). Critério de parada: backlog vazio ou próximo item exigir decisão do dono.
Todo texto novo passa pelo `docs/copy-deck.md` (voz, léxico, único diminutivo
"mãozinhas" na Home).
