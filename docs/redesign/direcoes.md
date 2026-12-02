# Direções criativas — Nery Assessoria Marketing

Base do diagnóstico (Fase 0 e código atual):

- O site hoje é correto, mas genérico: tudo centralizado, cartões iguais com a mesma sombra, hero com imagem inclinada e blur, quatro bibliotecas de ícones.
- A marca tem uma coisa forte e subutilizada: o roxo profundo e o monograma "NR" em formato de corte diagonal.
- O que a Nery vende é produção: gravação, edição, postagem, stories e tráfego pago. Isso é concreto, visual e tem ritmo de calendário. As duas direções partem disso, de jeitos diferentes.
- Limite de conteúdo: não existem números, cases nem depoimentos além de 2 (mesma empresa). Nenhuma direção depende de dado que não temos.

Observação sobre as capturas "antes": o Chrome headless não respeita 375 px (usei 500 px) e a home desktop saiu quase vazia porque as animações de entrada ainda não tinham rodado. Sobre, Serviços, Depoimentos e Contato estão legíveis. A home será recapturada via Chrome interativo na Fase 8.

---

## Direção A — "Pauta" (claro, tipográfico, organizado)

**Conceito.** O site se comporta como a pauta de uma produção: a página mostra o que será feito e em que ordem, sem enfeite. Passa a sensação de agência que tem processo e entrega, com a firmeza de quem já organizou o trabalho antes de você pedir.

**Elemento memorável (e só ele).** O hero é uma tipografia grande à esquerda e, à direita, uma "pauta da semana" em formato de tabela: dias da semana com as entregas reais (gravação, edição, postagem, stories, otimização do tráfego). É um exemplo ilustrativo, rotulado como tal, sem números. Todo o resto da página fica quieto.

### Paleta (derivada do roxo da marca)

| Token | Hex | Uso |
|---|---|---|
| `--paper` | `#F6F5FA` | fundo de página (branco levemente frio, não creme) |
| `--ink` | `#1B1033` | texto principal, títulos |
| `--ink-soft` | `#5A5272` | texto secundário |
| `--brand` | `#4718AD` | ação primária, links, foco |
| `--brand-deep` | `#2B1B4D` | seções escuras (CTA final, rodapé) |
| `--wash` | `#E4DBFF` | fundo de destaque suave, seleção |
| `--marker` | `#FFB547` | marca-texto, usado em 1 lugar por tela (o dia corrente na pauta e o foco do CTA) |
| `--line` | `#D9D4E8` | divisórias decorativas |
| `--line-strong` | `#8A82A3` | borda de campos de formulário |

Contraste (calculado, WCAG):

| Par | Razão | AA |
|---|---|---|
| `ink` em `paper` | 16,6:1 | passa |
| `ink-soft` em `paper` | 6,7:1 | passa |
| `brand` em `paper` | 9,7:1 | passa |
| branco em `brand` | 10,5:1 | passa |
| `marker` em `ink` | 10,2:1 | passa |
| `ink` em `wash` | 13,6:1 | passa |
| `line` em `paper` | 1,3:1 | **não usar** como borda de controle, só decorativa; campos usam `line-strong` |

### Tipografia

- **Manrope** 800 para títulos, com `letter-spacing: -0.03em` nos tamanhos grandes. Mantida: já está carregada, tem boa leitura em português e o peso 800 dá personalidade. O diferencial passa a ser a escala, não a fonte.
- **Inter** 400/500/600 para corpo e interface.
- Escala (px, com `clamp` no mobile): 12 / 14 / 16 / 20 / 28 / 40 / 64 / 88.
  - Corpo 16–18 com entrelinha 1,6.
  - Título do hero 64 (mobile 40), entrelinha 1,02.
  - Medida de linha máxima: 65 caracteres.
- Sem rótulos em caixa-alta acima dos títulos. Sem uma palavra colorida no meio da headline.
- Alinhamento: **à esquerda** em todo o site. O centro só aparece no CTA final.

### Espaço, raio, sombra, grid

- Base de 4 px. Espaçamento de seção em 3 tamanhos: 64 / 96 / 144 (mobile 48 / 72 / 96).
- Grid de 12 colunas, contêiner de 1200 px, gutter 24. Seções alternam 7/5, 5/7 e largura total para quebrar o ritmo.
- Raio: 4 px em campos e tags, 12 px em cartões, pílula só nos botões. Não é um raio único para tudo.
- Sombras: praticamente nenhuma. Hierarquia vem de linhas de 1 px e de blocos de cor. Uma única sombra, para o menu mobile aberto.
- Serviços não viram 6 cartões iguais: viram uma lista editorial em linhas (nome + descrição curta + o que entregamos), com divisórias. Sem numeração, porque os serviços não são uma sequência. O método (diagnóstico → estratégia → execução → otimização) é uma sequência de verdade e esse sim leva numeração.

### Movimento

- Um único momento orquestrado: no carregamento do hero, as linhas da pauta entram em sequência (opacity + translateY de 8 px, 40 ms de intervalo, 400 ms, ease-out `cubic-bezier(.22,1,.36,1)`).
- O resto responde a ação: hover e foco em links e botões (150 ms), botão com leve compressão ao pressionar (scale .98), menu mobile abrindo. Sem fade-in em cada seção.
- `prefers-reduced-motion`: tudo estático.
- Sem transição de página, sem blur.

### Wireframe da home (desktop; no mobile vira coluna única)

```
[logo NR]                    Serviços Sobre Depoimentos Contato  [Solicitar orçamento]
─────────────────────────────────────────────────────────────────────────────
HERO (esquerda, 7 col)                      PAUTA (direita, 5 col)
 Marketing completo,                         Exemplo de uma semana
 da gravação ao                              Seg  Gravação no local
 tráfego pago.                               Ter  Edição dos vídeos
 [parágrafo curto, 2 linhas]                 Qua  Postagem e stories
 [Solicitar orçamento]  Falar no WhatsApp    Qui  Ajuste do tráfego pago
                                             Sex  Relatório e próximos passos
─────────────────────────────────────────────────────────────────────────────
PROVA SOCIAL (faixa discreta)
 Empresas que atendemos: nomes dos parceiros em linha estática (sem marquee); logos só se autorizados
 [placeholder visível: "Depoimento real aqui" — o bloco aceita N depoimentos]
─────────────────────────────────────────────────────────────────────────────
SERVIÇOS (lista editorial em linhas, 8 col + descrição lateral)
 Gestão completa do Instagram ........ descrição · o que entregamos
 Conteúdo estratégico ................ descrição
 Gravação profissional no local ...... descrição
 Postagens e stories ................. descrição
 Tráfego pago (Google, Instagram, Facebook)
 Artes e identidade visual
─────────────────────────────────────────────────────────────────────────────
MÉTODO (fundo --wash, sequência real, 4 passos numerados em linha horizontal)
 1 Diagnóstico → 2 Estratégia → 3 Execução → 4 Otimização
─────────────────────────────────────────────────────────────────────────────
CTA FINAL (fundo --brand-deep, alinhado à esquerda)
 Uma frase + [Solicitar orçamento] (marker no foco) + WhatsApp
─────────────────────────────────────────────────────────────────────────────
RODAPÉ (--brand-deep, contraste AA, contatos, links legais)
```

### Riscos e o que NÃO faria

- Risco: sem foto real do trabalho, a pauta carrega o hero. Ela precisa estar bem escrita e rotulada como exemplo.
- Risco: o claro com muito texto pode ficar sem energia. A tipografia grande e as seções em `wash` e `brand-deep` compensam.
- Não faria: gradiente decorativo, imagem inclinada, cartões iguais em grade, ícone dentro de círculo, números de estatística sem fonte, âmbar em mais de um lugar por tela.

---

## Direção B — "Feed" (escuro, visual, ousado)

**Conceito.** O produto da Nery é o perfil do cliente, então o site se parece com um feed: fundo roxo-noite, imagens verticais (formato stories 9:16) e leitura rápida. Passa a sensação de agência criativa e atual, que vive no Instagram e domina o formato.

**Elemento memorável.** Uma faixa de quadros verticais 9:16 no hero, rolando na horizontal com o dedo ou o mouse (scroll-snap, sem autoplay), com o trabalho real dos clientes. O resto é texto claro sobre fundo escuro, bem contido.

### Paleta

| Token | Hex | Uso |
|---|---|---|
| `--night` | `#14092B` | fundo de página |
| `--surface` | `#1F1240` | blocos e campos |
| `--text` | `#F3EFFF` | texto principal |
| `--text-soft` | `#B9AEDB` | texto secundário |
| `--lilac` | `#B79CFF` | ação primária e links (versão clara do roxo da marca) |
| `--brand` | `#4718AD` | só em áreas de cor cheia (faixa de CTA) |
| `--hot` | `#FF5C8A` | 1 detalhe por tela (indicador "ao vivo" / gravando) |
| `--line` | `#3A2A66` | divisórias |

Contraste (calculado):

| Par | Razão | AA |
|---|---|---|
| `text` em `night` | 16,9:1 | passa |
| `text-soft` em `night` | 9,2:1 | passa |
| `lilac` em `night` | 8,4:1 | passa |
| `night` em `lilac` (botão) | 8,4:1 | passa |
| `text-soft` em `surface` | 8,3:1 | passa |
| `brand` (#4718AD) em `night` | 1,8:1 | **não usar** para texto ou ícone sobre o fundo escuro |

O roxo exato da marca quase some no escuro; por isso o `lilac` assume o papel de ação. É uma mudança perceptível na identidade.

### Tipografia

- **Bricolage Grotesque** (display, nova família) 700/800: grotesca variável com personalidade, cantos levemente irregulares, ótima em tamanhos grandes. Justificativa para sair da Manrope: no escuro a Manrope fica fria; precisamos de caráter. Custo: uma fonte a mais (substituiria a Manrope, não somaria).
- **Inter** para corpo.
- Escala: 12 / 14 / 16 / 20 / 28 / 44 / 72 / 96. Hero em 72 (mobile 44), entrelinha 1,0.
- Alinhamento à esquerda; títulos podem quebrar em 3 linhas curtas.

### Espaço, raio, sombra, grid

- Base de 4 px; seções 72 / 120 / 176.
- Grid de 12 colunas, 1280 px; o hero sangra até a borda direita.
- Raio: 20 px nos quadros 9:16 (lembram o celular), 8 px em controles, pílula nos botões.
- Sombras: nenhuma; profundidade por contraste de superfície (`night` → `surface`). Brilho suave (glow) só no botão primário em foco.

### Movimento

- A faixa de quadros desliza ao rolar (scroll-snap e parallax leve, só `transform`).
- Entrada do hero: título em 3 linhas, uma por vez, 500 ms.
- Hover nos quadros: avança 8 px e mostra legenda. Resto responde a ação (150–250 ms).
- `prefers-reduced-motion`: sem parallax, sem entrada animada.

### Wireframe da home

```
[logo branco]                Serviços Sobre Depoimentos Contato  [Solicitar orçamento]
─────────────────────────────────────────────────────────────────────────────
 Seu Instagram                          ┌────┐ ┌────┐ ┌────┐ ┌────┐ →
 trabalhando                            │9:16│ │9:16│ │9:16│ │9:16│   (scroll-snap)
 por você.                              │ ●  │ │    │ │    │ │    │
 [parágrafo]                            └────┘ └────┘ └────┘ └────┘
 [Solicitar orçamento]  WhatsApp
─────────────────────────────────────────────────────────────────────────────
PROVA SOCIAL: depoimento grande em tela cheia + [placeholder: depoimento real]
SERVIÇOS: 6 itens em mosaico assimétrico (1 grande + 5 pequenos), cada um com uma imagem vertical
MÉTODO: 4 passos em coluna lateral fixa (sticky) enquanto o conteúdo rola
CTA FINAL: faixa --brand de borda a borda
RODAPÉ: --night, contatos
```

### Riscos e o que NÃO faria

- **Risco principal:** a direção depende de material visual que não está no repositório (hoje há 3 fotos de banco e 2 retratos). Sem vídeos e posts reais dos clientes, vira um site de molduras vazias. Precisa de pelo menos 6–8 imagens verticais reais, com autorização.
- Risco: escuro total é mais difícil de manter legível em textos longos (política de privacidade, termos) e mexe na identidade (roxo da marca vira lilás).
- Risco: o logo atual é escuro; precisa usar a versão branca (`logo-horizontal-white.png`), que já existe.
- Não faria: neon, glassmorphism, autoplay de vídeo com som, grade de logos de clientes sem autorização, contadores animados de números.

---

## Recomendação: **Direção A — "Pauta"**

Motivos:

1. Funciona com o conteúdo que existe hoje; a B só funciona com material que ainda não temos.
2. Mantém a identidade (roxo exato, Manrope, logo atual) e custa menos: zero fonte nova.
3. Transmite o que um pequeno empresário quer saber antes de pedir orçamento: o que será feito, em que ordem e como falar com alguém.
4. Evita os vícios do site atual (centralização geral, cartões iguais) sem depender de efeitos.

Se o dono tiver ou conseguir 6–8 imagens verticais reais dos clientes, a B vale como segunda fase. Também dá para fazer a A hoje e levar a faixa 9:16 para a seção de prova social depois.

## O que preciso de você para seguir

1. Escolha: **A**, **B**, ou **A com ajustes** (diga quais).
2. Preencher no `prompt-redesign.md` as 2–3 referências de sites que você admira, se quiser que eu as considere.
3. Confirmar se a "pauta da semana" na home pode ser um exemplo ilustrativo, rotulado como exemplo, ou se prefere uma imagem real do trabalho.

---

## Decisão (2 dez 2026): híbrido A + faixa 9:16 da B

O cliente vai fornecer material real (fotos da equipe e do espaço, vídeos e posts verticais). Isso remove o principal risco da Direção B (falta de imagem). Decisão:

- **Base:** Direção A (claro, tipográfico, roxo exato da marca, Manrope, logo atual).
- **Elemento memorável:** a faixa de quadros verticais 9:16 da B, no hero, sobre uma seção `--brand-deep`.
- **Sai do hero:** a "pauta da semana" (pode voltar como bloco menor no método ou ser removida).
- **Âmbar (`--marker`):** um lugar por tela. Hoje, o botão primário sobre fundo escuro (hero e CTA final).
- **Postura:** clareza (referência Collins) e cor contida (referência That Lot).

### Direção B pura, registrada como alternativa

A Direção B descrita acima (fundo `--night` em todo o site, Bricolage Grotesque, lilás como ação, mosaico assimétrico de serviços, método com coluna fixa) continua válida como alternativa. Para retomá-la basta trocar os tokens do `@theme` e os `tone` das seções; os componentes de mídia (`<Media>`, `<WorkStrip>`, `<TeamPhoto>`, `<SpaceGallery>`) são os mesmos nas duas direções. O risco que sobra é a mudança de identidade: o roxo #4718AD quase some no escuro (1,8:1) e viraria lilás.

### Regras do material (implementadas em `src/content/media.ts` e `src/components/media/`)

1. Slots tipados: `<WorkStrip>` (9:16, scroll-snap), `<TeamPhoto>`, `<SpaceGallery>`, todos sobre `<Media>`.
2. Vídeo fica fora do repositório: `<Media>` recebe URL externa, usa poster, `preload="none"`, `muted`, `playsInline`, carrega só quando visível e tem botão de pausa. Sem hospedagem definida, nenhuma integração foi feita.
3. Todo item tem `alt`, `credit` e `authorization` no dado. Sem os três (e sem arquivo), o site mostra placeholder marcado. Rosto e logo exigem autorização do tipo correto.
4. Números de resultado só aparecem com `source` e `authorizedBy` (`src/content/results.ts`). Sem isso, `[PLACEHOLDER: dado real aqui]`.
