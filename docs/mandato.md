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
| URL da página do Facebook | `lib/site.ts` → `FACEBOOK_URL` (null = não aparece no footer) — criar |
| Fotos oficiais dos produtos | `public/produtos/<slug>.<ext>` (mesmos nomes; origens em `docs/FONTES-fotos-produtos.md`) |
| Depoimentos reais autorizados | `lib/testimonials.ts` (troca 1 para 1) |
| Logos de varejistas (se confirmado) | `lib/retailers.ts` + `public/varejo/` — criar stub vazio |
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

## Backlog priorizado (vivo)

1. ~~Consolidar onda G1/G2~~ ✅ 24/12 (build verde, /simplify aplicado).
2. Auditoria quádrupla em paralelo: responsividade real (Chrome 360/414/768/
   1024/1440), UI, UX, SEO → onda de correções. Consultor de arquitetura
   gera `docs/arquitetura.md` em paralelo.
3. Criar plugues faltantes: ~~`FACEBOOK_URL`~~ ✅, `lib/retailers.ts` stub.
4. Performance: pesos finais de imagem, LCP do hero, preloads.
5. Seção "Onde encontrar" (texto + CTA lojista; SEM logos de terceiros até
   confirmação do dono).
6. Dark mode fino pós-redesign (pares AA re-verificados).
7. Micro-interações consistentes (hover/focus states em tudo).
8. Re-rodar QA completo (célula F) e fechar os 🟡 restantes.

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
