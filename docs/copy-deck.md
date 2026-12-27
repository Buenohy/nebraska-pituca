# Copy deck — site Pituca (Nebraska)

**Célula:** G0 (copywriting) · **Data:** 24/12/2026 · **Status:** pronto para implementação

**Como usar este deck:** todo texto final está em **bloco de citação (`>`)** — copie dali, sem adaptar.
Tudo fora de citação é comentário ou instrução de aplicação. Rótulos de botão aparecem em **negrito dentro da citação**.

**Fatos permitidos (não adicionar outros):** desde 1970 (50+ anos) · sede própria de 2.500 m² no Ipiranga-SP · Anvisa · Inmetro (laboratórios credenciados) · livre de BPA · princípios ISO 9001/5S · WhatsApp e telefone (11) 4506-9199 · contato@pituca.com.br · marca da NEBRASKA · atacado para lojistas desde 1970 · tagline registrada "Coisa de criança.®".

⚠️ Cuidado mantido do original: o horário "segunda a sexta, 8h–17h" tem um `TODO: confirmar com o cliente` no código. O deck usa esse horário; confirmar com o dono antes de publicar.

---

## 1. A voz da Pituca

### 1.1 Personalidade

Carinho de família brasileira + confiança de indústria com 50 anos. A marca é **"coisa de criança" no encanto e adulta na responsabilidade**: fala de madrugada, colo e primeiro dente com ternura — e de Anvisa, Inmetro e fábrica com precisão. Nunca infantiliza quem lê; encanta falando do bebê, tranquiliza falando do processo.

Teste rápido para qualquer frase nova: *ela soaria natural dita por uma pessoa que trabalha há 30 anos na fábrica, explicando o produto para a própria filha que acabou de ser mãe?* Se sim, está na voz.

### 1.2 Registro

- Falar com mães e pais **de igual para igual**: "você" e "a gente" (nunca "conosco", "V. Sa.", "nossos clientes").
- **Frases curtas, verbos ativos.** Uma ideia por frase. Travessão para a virada, dois-pontos para a prova.
- **Zero corporativês:** proibido "soluções", "excelência", "comprometimento", "conformidade", "proporcionar", "visando".
- **Diminutivo com parcimônia:** o site inteiro usa UM "mãozinhas" (está no diferencial de ergonomia da Home, seção 2.4). Não adicionar outros.
- Concreto > abstrato: em vez de "qualidade", diga o que a qualidade faz (lote, selo, teste, troca sem burocracia).

### 1.3 Léxico da marca

| Usar | Evitar |
|---|---|
| cuidado, segurança, leveza | "soluções inovadoras", "inovador" solto |
| descoberta, primeira vez, rotina | "líder de mercado" (sem prova) |
| colo, madrugada, fase | "qualidade impecável", "excelência" |
| fabricar, fábrica, lote, selo | "produtos de alta performance" |
| a gente, você, sua família | "conosco", "o consumidor" |

### 1.4 Calibração: 3 antes → depois (tirados do site atual)

**A) Home > Hero > subtítulo** *(a frase se repetia 3× no site: hero, intro e Sobre)*
- Antes: "Mamadeiras e chupetas que unem a segurança e a tradição que você já confia ao design inovador que o seu bebê merece."
- Depois: "Mamadeiras, chupetas e acessórios para a fase em que tudo é primeira vez — fabricados com o rigor de quem faz isso desde 1970."
- Por quê: "design inovador que merece" é vago e repetido; a nova versão troca adjetivo por imagem ("primeira vez") e por prova ("desde 1970").

**B) Home > Diferencial Anvisa**
- Antes: "Segurança total e conformidade com as normas de saúde."
- Depois: "Nossos produtos seguem as resoluções da Anvisa para artigos de bebê. A gente confere cada exigência para você não precisar decifrar rótulo."
- Por quê: "conformidade com as normas" é corporativês; a nova diz quem regula, o que é regulado e o benefício de quem lê.

**C) Sobre > Visão**
- Antes: "Ser a marca líder e mais confiável no mercado de mamadeiras e chupetas, reconhecida pela qualidade, inovação e compromisso com a saúde infantil."
- Depois: "Ser a marca que vem à cabeça — e ao coração — quando uma família brasileira escolhe o que vai na boca do bebê."
- Por quê: remove "líder de mercado" sem prova e devolve a visão em linguagem de gente.

---

## 2. HOME (`app/page.tsx`)

### 2.1 HOME > HERO

**HOME > HERO > pill/eyebrow**
> Desde 1970 no colo das famílias brasileiras

**HOME > HERO > H1** — decisão: a tagline **é** o H1 (manter o "criança." em gradiente e o ® sobrescrito, como já está no código).
> Coisa de criança.®

**HOME > HERO > subtítulo**
> Mamadeiras, chupetas e acessórios para a fase em que tudo é primeira vez — fabricados com o rigor de quem faz isso desde 1970.

**HOME > HERO > CTA primário** (link `/produtos`)
> **Ver produtos**

**HOME > HERO > CTA secundário** (link `/contato`)
> **Falar com a gente**

**HOME > HERO > selos de confiança** (lista de 3 itens sob os CTAs)
> Aprovado pela Anvisa · Livre de BPA · Certificado pelo Inmetro

### 2.2 HOME > CARROSSEL > microcopy

Os `alt` das fotos já existem e ficam como estão. Rótulos acessíveis:

> aria-label do carrossel: **Destaques da Pituca** *(manter)*
> seta esquerda: **Foto anterior**
> seta direita: **Próxima foto**
> dots: **Ver foto {n}**
> rótulo de cada slide: **Foto {n} de {total}**
> botão pausa/play: **Pausar a troca automática de fotos** / **Retomar a troca automática de fotos** *(manter)*

### 2.3 HOME > INTRODUÇÃO

**HOME > INTRO > H2**
> Coisa de criança — e coisa muito séria.

**HOME > INTRO > parágrafo**
> Há mais de 50 anos a Pituca fabrica o que entra na rotina do bebê: a mamadeira da madrugada, a chupeta do soninho, o copo das primeiras tentativas. Cada detalhe nasce na nossa fábrica, no Ipiranga, com o cuidado de quem sabe que confiança não se pede — se constrói, mamada por mamada.

### 2.4 HOME > DIFERENCIAIS ("Por que escolher a Pituca?")

**HOME > DIFERENCIAIS > H2**
> Por que escolher a Pituca?

**HOME > DIFERENCIAIS > item 1 (Anvisa)**
> **Aprovado pela Anvisa**
> Nossos produtos seguem as resoluções da Anvisa para artigos de bebê. A gente confere cada exigência para você não precisar decifrar rótulo.

**HOME > DIFERENCIAIS > item 2 (BPA)**
> **Livre de BPA**
> Plástico atóxico, sem bisfenol A, em tudo o que encosta na boca do bebê. Segurança que começa na matéria-prima.

**HOME > DIFERENCIAIS > item 3 (ergonomia)** *(aqui mora o único diminutivo do site)*
> **Feito para mãozinhas**
> Argolas, alças e formatos na medida certa para o bebê pegar, largar e tentar de novo. Descobrir o mundo também é treino.

### 2.5 HOME > STATS (4 cartões — manter os números animados do `StatValue`)

**HOME > STATS > 1970**
> **1970**
> Mais de 50 anos de fabricação própria — meio século aprendendo com as famílias brasileiras o que a rotina com bebê pede de verdade.

**HOME > STATS > ISO 9001**
> **ISO 9001**
> Qualidade aqui é método, não slogan: a equipe trabalha segundo os princípios ISO 9001 e 5S, em cada turno e em cada lote.

**HOME > STATS > Inmetro**
> **Inmetro**
> Segurança não é promessa, é certificado: produtos testados por laboratórios credenciados pelo Inmetro e aprovados pela Anvisa.

**HOME > STATS > 2.500 m²**
> **2.500 m²**
> Sede própria no Ipiranga, em São Paulo, dedicada a uma coisa só: fabricar o que o seu bebê usa todos os dias.

### 2.6 HOME > CTA FINAL

**HOME > CTA FINAL > H2**
> Do primeiro dia em casa ao primeiro copo sem ajuda

**HOME > CTA FINAL > texto**
> A linha Pituca acompanha cada fase do bebê. Veja o catálogo completo ou chame a gente — ajudamos você a escolher.

**HOME > CTA FINAL > botão primário** (link `/produtos`)
> **Ver produtos**

**HOME > CTA FINAL > botão secundário** (link `/contato`)
> **Falar com a gente**

### 2.7 HOME > ONDE ENCONTRAR *(seção nova de 27/12 — backlog 5 do mandato; copy derivada das respostas 5.1-6 e 5.1-7 do FAQ, nenhum fato novo)*

**HOME > ONDE ENCONTRAR > H2**
> Onde encontrar a Pituca

**HOME > ONDE ENCONTRAR > texto**
> Nossos produtos estão em lojas de artigos infantis, farmácias e atacadistas de todo o Brasil. Não achou um ponto de venda perto de você? Chame a gente no WhatsApp que indicamos o revendedor mais próximo.

**HOME > ONDE ENCONTRAR > botão** (wa.me com `REVENDEDOR_MESSAGE`)
> **Encontrar um revendedor**

**HOME > ONDE ENCONTRAR > mensagem pré-preenchida** (`REVENDEDOR_MESSAGE` em `lib/site.ts`)
> Olá! Vim pelo site da Pituca e quero encontrar um revendedor perto de mim.

**HOME > ONDE ENCONTRAR > linha do lojista** (link wa.me com `REVENDA_MESSAGE`)
> Tem uma loja? **Chame o nosso time comercial e revenda Pituca →**

Nota: logos de varejistas NÃO entram no texto — só pelo gate `lib/retailers.ts` (vazio até o dono confirmar varejistas e direitos das logos; arquivos em `public/varejo/`).

---

## 3. SOBRE (`app/sobre/page.tsx`)

### 3.1 SOBRE > CABEÇALHO

**SOBRE > pill/eyebrow** *(manter como está)*
> Coisa de criança.® desde 1970

**SOBRE > H1** *(substitui "A Empresa")*
> Quem faz a Pituca

**SOBRE > lead**
> A infância é feita de primeiras vezes — a primeira mamada, o primeiro dente, o primeiro copo sem ajuda. A Pituca existe para estar por perto nesses momentos, com produtos que unem a segurança de uma indústria e o carinho de uma família. São mais de 50 anos de convivência com a rotina de quem cuida.

### 3.2 SOBRE > HISTÓRIA

**SOBRE > HISTÓRIA > H2**
> Desde 1970, no mesmo bairro, no mesmo ofício

**SOBRE > HISTÓRIA > parágrafo 1**
> A Pituca nasceu em 1970, no Ipiranga, em São Paulo, pelas mãos da Nebraska — e com uma missão simples: facilitar o dia a dia de quem cuida de um bebê. Começamos pelas mamadeiras e chupetas, e nunca mais paramos.

**SOBRE > HISTÓRIA > parágrafo 2**
> Mais de 50 anos depois, seguimos no mesmo bairro, agora em uma sede própria de 2.500 m² dedicada por inteiro a fabricar o que o bebê precisa. A equipe trabalha segundo os princípios ISO 9001 e 5S — porque constância, para nós, vale mais do que pressa.

**SOBRE > HISTÓRIA > parágrafo 3**
> Essa disciplina aparece onde importa: cada item é livre de BPA, segue as resoluções da Anvisa e é testado por laboratórios credenciados pelo Inmetro. Cuidar bem é — e sempre foi — Coisa de criança.®

### 3.3 SOBRE > MISSÃO / VISÃO / VALORES

**SOBRE > CRENÇAS > H2 da seção** *(manter)*
> No que acreditamos

**SOBRE > Missão**
> Facilitar a rotina de quem cuida de um bebê: produtos seguros, simples de usar e feitos para durar o quanto a fase durar.

**SOBRE > Visão**
> Ser a marca que vem à cabeça — e ao coração — quando uma família brasileira escolhe o que vai na boca do bebê.

**SOBRE > Valores** (4 bullets paralelos, substituem os 4 atuais)
> Segurança primeiro: nenhum produto sai da fábrica sem cumprir Anvisa e Inmetro.
> Simplicidade de verdade: produto bom resolve a rotina, não complica.
> Gente cuidando de gente: atendimento humano e troca sem burocracia.
> Orgulho de fabricar aqui: técnica, emprego e meio século de Ipiranga.

---

## 4. PRODUTOS (`app/produtos/page.tsx` + `lib/products.ts`)

### 4.1 PRODUTOS > HERO

**PRODUTOS > HERO > eyebrow** *(manter)*
> Coisa de criança.®

**PRODUTOS > HERO > H1** *(substitui "Nossos produtos"; reforça a fabricação própria)*
> O que a gente fabrica

**PRODUTOS > HERO > lead**
> Da primeira mamada ao primeiro prato: mamadeiras, chupetas, mordedores e acessórios feitos pela Pituca desde 1970 — todos livres de BPA.

### 4.2 PRODUTOS > intro de categoria (1 frase, entra logo abaixo do H2 de cada categoria — bloco novo para o design posicionar)

**PRODUTOS > CATEGORIA > Mamadeiras**
> Leves, livres de BPA e com válvula que ajuda a reduzir as cólicas — para mamadas tranquilas a qualquer hora, inclusive às 3 da manhã.

**PRODUTOS > CATEGORIA > Chupetas**
> Silicone macio, escudo ventilado e o tamanho certo para cada fase — do primeiro sono do recém-nascido em diante.

**PRODUTOS > CATEGORIA > Mordedores**
> Texturas que massageiam a gengiva e ocupam o bebê na chegada dos primeiros dentes — tudo atóxico e no peso certo para mãos pequenas.

**PRODUTOS > CATEGORIA > Copos e Pratos**
> Para a fase do "eu sozinho": leves, resistentes a quedas e fáceis de lavar.

**PRODUTOS > CATEGORIA > Acessórios**
> Os coadjuvantes que seguram a rotina: bico de reposição, proteção para amamentar e clássicos que atravessam gerações.

### 4.3 PRODUTOS > 14 descrições (campo `descricao` em `lib/products.ts`; nomes e slugs não mudam)

**`mamadeira-acint-london-azul-240ml` — Mamadeira Acint London Azul 240 ml**
> Bico e válvula de silicone que ajudam a reduzir as cólicas, nos 240 ml certos para as mamadas do dia a dia. Tampa contra vazamentos para viver na bolsa, corpo leve e livre de BPA.

**`mamadeira-acint-london-rosa-240ml` — Mamadeira Acint London Rosa 240 ml**
> A mesma Acint London que ajuda a reduzir as cólicas, agora em rosa translúcido que deixa ver a medida. Livre de BPA, com tampa contra vazamentos — pronta para casa e para a rua.

**`chupeta-recem-nascido-azul-360` — Chupeta Recém-Nascido Azul**
> Feita para os primeiros meses: bico de silicone macio e escudo anatômico com furos que deixam a pele respirar. A argola facilita pegar e devolver — inclusive no escuro, de madrugada.

**`chupeta-recem-nascido-rosa-360` — Chupeta Recém-Nascido Rosa**
> A companheira dos primeiros sonos, no tamanho certo para recém-nascidos. Silicone macio, leve e livre de BPA, com escudo ventilado que respeita a pele delicada.

**`chupeta-tamanho-2` — Chupeta Tamanho 2**
> Para o bebê que cresceu e pede um bico maior: o tamanho 2 acompanha a nova fase sem mudar o que já funcionava. Escudo ventilado, silicone macio e a mesma segurança certificada.

**`mordedor-london-chaves` — Mordedor Chaves (London)**
> Um molho de chaves que o bebê pode chamar de seu: cada chave tem uma textura diferente para massagear a gengiva na chegada dos primeiros dentes. Material atóxico e livre de BPA.

**`mordedor-figuras-rosa` — Mordedor Figuras Rosa**
> Formas divertidas e superfície texturizada para o bebê morder, apertar e explorar. Material atóxico, indicado a partir dos 2 meses.

**`mordedor-urso-azul` — Mordedor Urso Azul**
> O ursinho que alivia a fase da dentição: macio nos pontos certos e leve o bastante para o bebê segurar sozinho. Atóxico e livre de BPA.

**`mordedor-elefante-azul` — Mordedor Elefante Azul**
> Elefante com argola para morder, apertar e girar — texturas que massageiam a gengiva enquanto divertem. Atóxico, indicado a partir dos 2 meses.

**`copo-com-bico` — Copo com Bico**
> O primeiro copo de gente grande: bico macio para a transição da mamadeira e alças firmes para o bebê treinar beber sozinho. Menos derramamento, mais autonomia.

**`prato-infantil` — Prato Infantil**
> No tamanho certo das primeiras papinhas, leve de levar à mesa e resistente a quedas — porque elas vão acontecer. Fácil de lavar no dia a dia.

**`bico-mamadeira-826` — Bico de Mamadeira 826**
> O bico de reposição que mantém a mamadeira da família sempre pronta: silicone redondo e macio, fácil de encaixar. Higienize como o original e troque a cada 2 meses de uso.

**`protetor-de-seios-silicone` — Protetor de Seios de Silicone**
> Silicone flexível e discreto para usar sob o sutiã, protegendo os seios durante a amamentação. Conforto para a mãe nos dias em que tudo está mais sensível.

**`alfinete-seguranca-3-unidades` — Alfinete de Segurança (3 unidades)**
> O clássico que atravessa gerações: cabeça de ursinho e trava que mantém a ponta longe do bebê. Latão resistente à ferrugem, cartela com 3 unidades.

### 4.4 PRODUTOS > bloco "Não encontrou?"

**PRODUTOS > FECHO > H2** *(manter)*
> Não encontrou o que procurava?

**PRODUTOS > FECHO > texto**
> Nosso catálogo completo vai além do site. Chame a gente no WhatsApp: atendemos famílias e lojistas, e ajudamos a encontrar o item certo para a fase do seu bebê.

**PRODUTOS > FECHO > botão**
> **Chamar no WhatsApp**

### 4.5 PRODUTOS > CTA WhatsApp no card de produto (`ProductCard`)

Decisão: dois rótulos, por intenção. No **card de produto** (intenção de pedido de um item específico), fica a sugestão do briefing:
> **Pedir pelo WhatsApp**

No **fecho do catálogo** (dúvida geral), "Chamar no WhatsApp" (acima, 4.4). Não usar os dois rótulos no mesmo bloco.

### 4.6 PRODUTOS > mensagens pré-preenchidas do wa.me (função `whatsappLink` em `lib/products.ts`)

**Sem produto:**
> Olá! Vim pelo site da Pituca e quero saber mais sobre os produtos.

**Com produto** (manter `: ${nomeProduto}` no fim — o dois-pontos evita problema de gênero com o nome do produto):
> Olá! Vim pelo site da Pituca e quero saber mais sobre: {nome do produto}

---

## 5. FAQ (`app/faq/page.tsx`)

Nota de implementação: manter os `value` de cada item (`esterilizacao`, `troca-bico`…) — só `question` e `answer` mudam. O JSON-LD usa as mesmas strings, então atualiza junto.

**FAQ > H1** *(manter)*
> Perguntas frequentes

**FAQ > lead**
> As dúvidas mais comuns de quem cuida de um bebê com a Pituca por perto — respondidas sem rodeios. Não achou a sua? Fale com a gente no fim da página.

### 5.1 As 9 perguntas (mesmos fatos, pergunta como uma mãe perguntaria)

**FAQ > 1 (`esterilizacao`)**
> **Preciso ferver a mamadeira e a chupeta antes do primeiro uso?**
> Precisa, sim. Ferva as peças por cerca de 5 minutos (ou use um esterilizador) e deixe secar naturalmente sobre um pano limpo. Depois, é só seguir as instruções de preparo que vêm na embalagem.

**FAQ > 2 (`troca-bico`)**
> **De quanto em quanto tempo preciso trocar o bico e a chupeta?**
> Faça um teste rápido antes de cada uso: puxe o bico em todas as direções. Apareceu furo, rachadura, mudança de cor ou o material ficou pegajoso? Troque na hora. E mesmo sem nenhum sinal, o ideal é substituir bicos e chupetas a cada 2 meses de uso.

**FAQ > 3 (`bpa-free`)**
> **O que quer dizer "livre de BPA"?**
> BPA (bisfenol A) é uma substância química que já foi comum na fabricação de plásticos. No Brasil, a Anvisa proíbe o BPA em mamadeiras e artigos de alimentação infantil — e os produtos Pituca atendem integralmente a essa exigência. Pode usar sem preocupação.

**FAQ > 4 (`certificacoes`)**
> **Os produtos Pituca têm o selo do Inmetro?**
> Têm. No Brasil, chupetas, mamadeiras e bicos passam por certificação obrigatória — e os produtos Pituca são certificados conforme os regulamentos do Inmetro, além de seguir as resoluções da Anvisa para artigos de bebê. O selo de identificação está na embalagem: procure por ele.

**FAQ > 5 (`higienizacao`)**
> **Como lavar mamadeiras e chupetas no dia a dia?**
> Logo após o uso, lave as peças com água corrente, detergente neutro e uma escova só delas, enxaguando bem. Esterilize na frequência que o pediatra do seu bebê orientar e guarde tudo seco, em um recipiente limpo e tampado.

**FAQ > 6 (`onde-comprar`)**
> **Onde encontro os produtos Pituca para comprar?**
> Em lojas de artigos infantis, farmácias e atacadistas de todo o Brasil. Não achou um ponto de venda perto de você? Chame a gente no WhatsApp que indicamos o revendedor mais próximo.

**FAQ > 7 (`revenda`)** *(mantém o CTA)*
> **Tenho uma loja. Como faço para revender Pituca?**
> Vendemos no atacado para lojistas e distribuidores de todo o Brasil — é assim desde 1970. Chame o nosso time comercial no WhatsApp para conhecer o catálogo, os preços e as condições de revenda.
>
> Botão: **Falar com o comercial no WhatsApp**

**FAQ > 8 (`troca-defeito`)**
> **O produto veio com defeito. Como funciona a troca?**
> Guarde a nota fiscal e fale com a loja onde comprou, ou direto com o nosso atendimento. Defeito de fabricação a gente troca conforme o Código de Defesa do Consumidor — sem burocracia.

**FAQ > 9 (`sac`)**
> **Como falo com o atendimento da Pituca?**
> De segunda a sexta, das 8h às 17h: pelo WhatsApp e telefone (11) 4506-9199 ou pelo e-mail contato@pituca.com.br. Mandou mensagem fora do horário? Respondemos no próximo dia útil.

### 5.2 FAQ > bloco final "Ainda tem dúvidas?"

**FAQ > CTA > H2** *(manter)*
> Ainda tem dúvidas?

**FAQ > CTA > texto**
> Fale direto com quem entende do assunto — sem robô e sem formulário.

**FAQ > CTA > cartão WhatsApp > descrição**
> A resposta mais rápida, em horário comercial.

**FAQ > CTA > cartão E-mail > descrição**
> Para conversas mais longas: trocas, dúvidas detalhadas e parcerias.

**FAQ > CTA > link final** *(manter)*
> Ver todos os canais de atendimento →

---

## 6. CONTATO (`app/contato/page.tsx`)

**CONTATO > H1** *(manter — já está na voz)*
> Fale com a gente

**CONTATO > lead**
> Sem formulário e sem espera no menu: escolha um canal e fale direto com a equipe Pituca.

### 6.1 Cartões de canal

**CONTATO > cartão WhatsApp (destaque)**
> **WhatsApp** · (11) 4506-9199
> O caminho mais rápido: chame a gente e receba resposta em horário comercial.

**CONTATO > cartão Telefone**
> **Telefone** · (11) 4506-9199
> Prefere ligar? A gente atende em horário comercial.

**CONTATO > cartão E-mail**
> **E-mail** · contato@pituca.com.br
> Para o que pede mais detalhe: trocas, sugestões e parcerias.

**CONTATO > cartão Horário** *(⚠️ confirmar horário com o dono — TODO no código)*
> **Horário de atendimento** · Segunda a sexta, das 8h às 17h
> Fora desse horário, a gente responde no próximo dia útil.

**CONTATO > cartão Endereço**
> **Endereço** · Ipiranga — São Paulo/SP
> Toque e abra a rota no Google Maps.

### 6.2 Bloco do mapa

**CONTATO > MAPA > H2** *(manter)*
> Onde estamos

**CONTATO > MAPA > texto**
> No Ipiranga, em São Paulo — o mesmo bairro desde 1970.

**CONTATO > MAPA > title do iframe** *(manter)*
> Mapa do bairro Ipiranga, São Paulo/SP — região da Pituca

---

## 7. FOOTER (`components/Footer.tsx`)

**FOOTER > frase institucional** (a frase-núcleo "Pituca é uma marca NEBRASKA" fica, o entorno melhora)
> Coisa de criança.® desde 1970. Pituca é uma marca NEBRASKA, fabricada no Ipiranga, em São Paulo.

Nota: o original diz "empresa NEBRASKA"; juridicamente a Pituca é **marca** da Nebraska — se o dono preferir manter "empresa", trocar só essa palavra.

**FOOTER > linha de direitos** (usar o ano corrente dinâmico)
> © {ano} Nebraska — Todos os direitos reservados. Coisa de criança.® é marca registrada.

---

## 8. METADATA (`app/layout.tsx` + `metadata` de cada página)

### 8.1 Title default do site (home) — template `%s | Pituca` fica como está
> Pituca | Mamadeiras e chupetas — Coisa de criança.®

### 8.2 Description default / HOME (154 caracteres)
> Mamadeiras, chupetas e acessórios de bebê fabricados desde 1970 no Ipiranga, em São Paulo. Livres de BPA, com certificação Inmetro e aprovação Anvisa.

**OG image alt** *(ajuste mínimo)*
> Logo Pituca — Coisa de criança.®

### 8.3 PRODUTOS > description (154 caracteres)
> Catálogo Pituca: mamadeiras, chupetas, mordedores, copos, pratos e acessórios para cada fase do bebê. Fabricação própria desde 1970 — peça pelo WhatsApp.

### 8.4 SOBRE > description (147 caracteres)
> Desde 1970 no Ipiranga, em São Paulo, a Pituca — marca da Nebraska — fabrica mamadeiras e chupetas com segurança de indústria e carinho de família.

### 8.5 FAQ > description (153 caracteres)
> Esterilização, troca de bicos, BPA, selo do Inmetro, onde comprar e revenda: as respostas da Pituca para as dúvidas mais comuns de mães, pais e lojistas.

### 8.6 CONTATO > description (151 caracteres)
> Fale com a Pituca: WhatsApp e telefone (11) 4506-9199 ou contato@pituca.com.br. Atendimento de segunda a sexta, das 8h às 17h. Ipiranga, São Paulo/SP.

Os `title` por página ("Produtos", "Sobre", "Perguntas frequentes", "Contato") ficam como estão — o template completa com "| Pituca".

---

## 9. 404 (`app/not-found.tsx`)

O numeral "404" grande fica. Abaixo dele:

**404 > título (H2)**
> Essa página engatinhou para longe

**404 > texto**
> O endereço que você procurou não existe ou mudou de lugar. Mas calma: o caminho de volta está logo aqui embaixo.

**404 > botão** (link `/`)
> **Voltar para o início**

---

## 10. Checklist — onde cada bloco entra

| Arquivo | Blocos do deck |
|---|---|
| `app/layout.tsx` | 8.1 (title default), 8.2 (description default + OG alt) |
| `app/page.tsx` | 2.1 hero (pill, H1, subtítulo, CTAs, selos) · 2.3 intro · 2.4 diferenciais · 2.5 stats · 2.6 CTA final · 2.7 onde encontrar |
| `components/HomeCarousel.tsx` | 2.2 microcopy do carrossel (só aria-labels; `alt` das fotos não mudam) |
| `app/sobre/page.tsx` | 3.1 cabeçalho · 3.2 história (3 §§) · 3.3 missão/visão/valores + 8.4 description |
| `app/produtos/page.tsx` | 4.1 hero · 4.2 intros de categoria (bloco novo sob cada H2) · 4.4 fecho "não encontrou" + 8.3 description |
| `lib/products.ts` | 4.3 as 14 `descricao` · 4.6 mensagens do `whatsappLink` |
| `components/ProductCard.tsx` | 4.5 rótulo do CTA ("Pedir pelo WhatsApp") |
| `app/faq/page.tsx` | 5 lead · 5.1 as 9 perguntas/respostas (JSON-LD atualiza junto) · 5.2 bloco final + 8.5 description |
| `app/contato/page.tsx` | 6 lead · 6.1 cinco cartões · 6.2 bloco do mapa + 8.6 description |
| `components/Footer.tsx` | 7 frase institucional + linha de direitos |
| `app/not-found.tsx` | 9 título, texto e botão |

**Avisos para quem implementa:**
1. O subtítulo antigo do hero se repetia em 3 lugares (hero da Home, intro da Home e história do Sobre) — o deck já desfaz a repetição; não reaproveitar a mesma frase em dois blocos.
2. Único diminutivo do site: "mãozinhas" no diferencial 2.4. Não adicionar outros.
3. Horário de atendimento (8h–17h): confirmar com o dono (TODO existente em `app/contato/page.tsx`).
4. Nada neste deck adiciona fatos novos: só reorganiza 1970, 2.500 m², Anvisa, Inmetro, BPA-free, ISO 9001/5S, contatos e Nebraska.
