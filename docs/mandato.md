# Mandato de operação autônoma — site Pituca

> Escrito em 24/12/2026 pelo orquestrador (N07) a pedido do dono (Bruno).
> Todo agente que trabalhar neste repo lê este arquivo ANTES de agir.
> O gerente (orquestrador) o mantém atualizado a cada onda.

## Papel do gerente

O orquestrador age como gerente-proxy do dono entre as ondas: consolida o
trabalho das células, audita com os guardiões de UI e UX, decide a próxima
melhoria pelo backlog abaixo e despacha. O dono decide o QUÊ; o gerente decide
COMO e QUANDO, dentro dos limites deste mandato.

## Objetivos do dono (em ordem)

1. Site profissional com a cara da marca: paleta do logo oficial, voz do
   `docs/copy-deck.md`, direção da pesquisa de concorrentes (célula E).
2. UI e UX de qualidade, responsivo de 360 px a 1440 px+.
3. Tudo que depende do dono fica PRONTO PARA PLUGAR (ver seção de plugues):
   estrutura no ar com placeholder marcado, troca em um único lugar.

## O gerente PODE sem perguntar

- Melhorias locais na branch `feat/site-completo`; commits locais pequenos e
  lógicos (nunca push).
- Placeholders estruturados com `TODO:` visível no código.
- Refactors seguros, otimização de imagem/performance, acessibilidade,
  correções de QA.

## O gerente NÃO PODE (registra em "Aguardando o dono" e segue com o resto)

- Push, publicar, mexer em DNS/infra.
- Inventar fatos, depoimentos apresentados como reais, logos/parcerias de
  terceiros, fotos com direitos não validados.
- Reverter decisões já tomadas pelo dono: paleta do logo, tipografia
  Fredoka/Nunito, contato por canais diretos (sem formulário), export
  estático para o sites-1, sem GSAP nem dependência pesada nova.

## Pontos de plugue (trocar depois, em UM lugar só)

| O que falta | Onde plugar |
|---|---|
| Domínio definitivo | `lib/site.ts` → `SITE_URL` |
| Horário de atendimento | `lib/site.ts` → `HOURS_DISPLAY` |
| URL da página do Facebook | `lib/site.ts` → `FACEBOOK_URL` (null = não aparece no footer) |
| Fotos oficiais dos produtos | `public/produtos/<slug>.<ext>` (mesmos nomes; origens em `docs/FONTES-fotos-produtos.md`) |
| Depoimentos reais autorizados | `lib/testimonials.ts` (troca 1 para 1) |
| Logos de varejistas (se confirmado) | `lib/retailers.ts` → `retailers` (stub criado 27/12; vazio = seção "Onde encontrar" sem logos) + `public/varejo/` |
| Endereço completo + pino do mapa | `lib/site.ts` → `ADDRESS_DISPLAY`, `MAPS_EMBED_URL` |

## Guardiões permanentes (re-acionados a cada onda)

- **UI** — hierarquia, espaçamento, tipografia, cor/contraste, estados
  hover/focus, dark mode, consistência de componentes.
- **UX** — jornada, clareza, CTAs, scanabilidade, fricção, ergonomia mobile,
  acessibilidade prática.
- **SEO** — metadata/OG por página, JSON-LD, sitemap/robots, headings,
  conteúdo, fundamentos de Core Web Vitals.
- **Arquitetura (consultor)** — mantém `docs/arquitetura.md` com diagramas
  Mermaid do projeto; responde perguntas do dono sobre o código.
- **Temas/Contraste** (criado 25/12 a pedido do dono) — mede no navegador o
  contraste real texto×fundo de todas as páginas nos temas claro E escuro
  (WCAG AA computado), valida que `.dark` aplica, screenshots de evidência.

## Backlog priorizado (vivo)

1. ~~Consolidar onda G1/G2~~ ✅ 24/12 (build verde, /simplify aplicado).
2. ~~Auditoria quíntupla em paralelo: responsividade real (Chrome 360/414/
   768/1024/1440), UI, UX, SEO + consultor de arquitetura~~ ✅ 25/12 —
   5 relatórios entregues; `docs/arquitetura.md` criado. Auditor de
   Temas/Contraste adicionado na mesma onda (relatório pendente).
2b. ~~Onda de correção consolidada~~ ✅ 25/12 (células FIX + ASSETS) —
   4 P0 (hero pinta sem JS + reduced-motion corrigido; dark mode; depoimentos
   fictícios desativados por gate), 12 P1 e 16 P2 aplicados; /simplify
   (TEXT_LINK_CLASSES e SelosBand deduplicados). Verificação: tsc/lint/build
   verdes; contraste re-medido no Chrome = **0 reprovas nos 2 temas**
   (429 pares/tema); reduced-motion ok; foco contido no menu mobile.
   Restos cosméticos movidos para o item 7.
3. ~~Criar plugues faltantes: `FACEBOOK_URL` ✅, `lib/retailers.ts` stub~~
   ✅ 27/12 — stub criado e já ligado ao gate da seção "Onde encontrar".
4. ~~Performance fase 2: cortar JS da home (migrar `Reveal` para o padrão
   CSS do FAQ)~~ ✅ 27/12 — Home 100% CSS (`ANIMATE_IN_CLASSES` em
   `lib/utils.ts`), `Reveal` removido do código; 15 fronteiras de cliente a
   menos; JS referenciado pela home 963→950 KB (o chunk motion continua, por
   Navbar/AnnouncementBar/ProductCard — virou o item 9). O LCP em si já
   tinha sido resolvido na onda 2b.
5. ~~Seção "Onde encontrar"~~ ✅ 27/12 — texto do copy-deck §2.7 + CTA
   revendedor (`REVENDEDOR_MESSAGE`) + linha do lojista; SEM logos de
   terceiros (gate `lib/retailers.ts` vazio até confirmação do dono).
6. ~~Dark mode fino pós-redesign (pares AA re-verificados)~~ ✅ 25/12 —
   auditor de Temas mediu 0 reprovas nos 2 temas após a onda 2b.
7. ~~Polimento restante~~ ✅ 27/12 — acento amarelo no hero de /produtos e
   na 404; `lib/metadata.ts` (`pageMetadata()`) unifica o bloco OG/Twitter
   das 4 páginas internas; `docs/arquitetura.md` re-sincronizado.
8. Re-rodar QA completo (célula F) e fechar os 🟡 restantes. Parcial 27/12:
   tsc/lint/build verdes; conteúdo conferido no `out/`; responsividade
   re-medida por CDP com emulação mobile — **0 overflow horizontal em
   7 larguras (360-1440) × 5 páginas**; mapa de /contato corrigido a pedido
   do dono (iframe acompanha o cartão; card Endereço centrado no desktop).
   Falta a matriz completa dos guardiões (30 combinações + contraste).
9. (novo, candidato) Tirar o motion/react de Navbar/AnnouncementBar/
   ProductCard para zerar o chunk motion da home — avaliar custo×benefício
   antes de executar.

## Critério de parada

Backlog vazio, ou o próximo item exigir decisão do dono. Nesse caso: parar
células, atualizar "Aguardando o dono" e deixar relatório final da onda.

## Aguardando o dono

- Validar/substituir as 11 fotos de varejo (`docs/FONTES-fotos-produtos.md`).
- Confirmar: o (11) 4506-9199 tem WhatsApp? (o site inteiro linka wa.me nele)
- Domínio definitivo (pituca.com.br?).
- Horário de atendimento real.
- URL da página do Facebook (ou confirmar que não existe).
- Endereço completo para o mapa.
- Depoimentos reais autorizados (3) para substituir os placeholders.
- Grafia "Acint" e SKU "Chupeta Tamanho 2" (célula A não confirmou).
- Footer: "empresa NEBRASKA" vs "marca NEBRASKA" (flag do copy deck).
- SEO: confirmar com o cliente os claims "mamadeira anticólica" (linha
  Acint?) e "chupeta ortodôntica" — só entram no copy com confirmação.
- Jurídico: validar o uso dos nomes Anvisa/Inmetro/BPA como selos gráficos
  próprios (`components/Testimonials.tsx:33-35`).
- Fotos reais para 3 produtos hoje em SVG ilustrativo: chupeta-tamanho-2,
  copo-com-bico, prato-infantil (`lib/products.ts`).
