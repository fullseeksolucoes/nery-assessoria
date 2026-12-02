# Pendências de texto: posicionamento (Google Ads?)

**Nada foi alterado.** Este arquivo só lista, para confirmar com o cliente, onde o site hoje descreve de formas diferentes o que a Nery Assessoria entrega.

## A pergunta para o cliente

> Vocês oferecem **gestão de anúncios no Google (Google Ads)** ou só **Instagram e Facebook**? O serviço é **"gestão do Instagram"** ou **marketing completo** (Instagram, Facebook e outros canais)?

## O conflito hoje

| Onde | O que diz |
|---|---|
| Hero da home | "cuidamos dos anúncios no **Google, Instagram e Facebook**" |
| Serviço "Tráfego pago estratégico" | "Gestão de anúncios no **Instagram e Facebook Ads**" (sem Google) |
| Rodapé | "focada na gestão completa do **Instagram**" |

Se o cliente **oferece** Google Ads, o serviço de tráfego e vários textos "só Instagram" ficam curtos. Se **não oferece**, o hero promete algo que o resto do site não entrega. Em qualquer caso, o ideal é um único posicionamento em todos os textos abaixo.

## Ocorrências, por tema

Linhas conferidas em 2 dez 2026 (podem se deslocar com edições).

### 1. Menções a Google

| Arquivo:linha | Texto atual |
|---|---|
| `src/components/home/hero.tsx:30-31` | "Gravamos, editamos, postamos e cuidamos dos anúncios no Google, Instagram e Facebook. Atendemos empresas de Belo Horizonte e região." |

É a **única** menção a Google no site. As páginas de Serviços, Sobre, Contato e Depoimentos não falam em Google.

### 2. Menções a Facebook

| Arquivo:linha | Texto atual |
|---|---|
| `src/components/home/hero.tsx:30-31` | (mesma frase acima) |
| `src/content/services.ts:25` | "Gestão de anúncios no Instagram e Facebook Ads focada em alcance, engajamento e conversão." (serviço "Tráfego pago estratégico") |

O serviço em `services.ts` alimenta a **lista de serviços** da home e de /servicos, o **rodapé** ("Nossos serviços") e o **JSON-LD `Service`** de /servicos.

### 3. "Tráfego pago" sem dizer a plataforma

| Arquivo:linha | Texto atual |
|---|---|
| `src/components/home/hero.tsx:24` | **Título (h1):** "Marketing completo, da gravação ao tráfego pago." |
| `src/app/(site)/servicos/page.tsx:22` | **Título (h1):** "Estratégia, conteúdo e tráfego trabalhando juntos" |
| `src/app/(site)/servicos/page.tsx:23` | "Cuidamos de todo o seu Instagram, do conteúdo ao tráfego pago, com estratégia e foco em resultado." |
| `src/components/home/services-list.tsx:17` | "Não entregamos serviços soltos. Cuidamos de todo o processo, do conteúdo ao tráfego pago." |
| `src/content/method.ts:15` | (Execução) "...cuidamos das postagens e do tráfego pago, tudo com atenção aos detalhes e consistência." |
| `src/content/seo.ts:22` | **Description da home:** "Gravação, edição, postagens e tráfego pago em um só lugar. Marketing completo para empresas de Belo Horizonte e região." |
| `src/content/seo.ts:36` | **Description de /servicos:** "Gestão de Instagram, conteúdo, gravação no local, postagens, stories e tráfego pago para empresas..." |
| `src/app/opengraph-image.tsx:6` e `:42` | Imagem de compartilhamento: "Marketing completo, da gravação ao tráfego pago." (e o `alt`) |

### 4. Escopo "só Instagram" (gestão do Instagram)

| Arquivo:linha | Texto atual |
|---|---|
| `src/components/footer.tsx:36` | "Assessoria de marketing focada na gestão completa do Instagram." |
| `src/content/services.ts:3` | Serviço: "Gestão completa do Instagram" |
| `src/content/services.ts:5` | "Cuidamos de todo o seu Instagram para você não se preocupar com nada..." |
| `src/components/home/services-list.tsx:16` | **Título da seção:** "Tudo o que sua empresa precisa para crescer no Instagram" |
| `src/app/(site)/sobre/page.tsx:18` | "Gestão completa do Instagram com estratégia, conteúdo profissional e foco em resultado real." |
| `src/components/about/beliefs.tsx:6` | Missão: "Ajudar empresas a crescerem no Instagram com estratégia..." |
| `src/components/about/story.tsx:30` e `:42` | "...sabemos que cuidar do Instagram dá trabalho..." / "...transformar o Instagram em um canal que gere resultado de verdade..." |
| `src/components/conversion-section.tsx:25` | Mensagem pré-preenchida do WhatsApp: "...crescimento do meu negócio no Instagram." |
| `src/content/seo.ts:20` | **Título da home:** "Nery Assessoria Marketing \| Gestão de Instagram em BH" |
| `src/content/seo.ts:29` | **Description de /sobre:** "...como cuidamos do Instagram de empresas de Belo Horizonte e região." |
| `src/content/seo.ts:34` | **Título de /servicos:** "Serviços de marketing para Instagram" |
| `src/content/seo.ts:43` | **Description de /depoimentos:** "...trabalho da Nery Assessoria em gestão de Instagram e marketing." |

## O que depende da resposta

| Se o cliente... | Onde mexer |
|---|---|
| **Oferece Google Ads** | Serviço de tráfego (`services.ts:25`) passa a citar Google; manter o hero; decidir se os textos "só Instagram" da seção 4 viram "marketing digital / redes sociais e anúncios". |
| **Não oferece Google Ads** | Tirar "Google" do hero (`hero.tsx:30`). |
| **Quer posicionar como "marketing completo"** | Os títulos/descriptions da seção 4 (principalmente `seo.ts:20`, `:34`, `:43`) e o rodapé. |
| **Mantém o foco no Instagram** | Rever o h1 "Marketing completo..." e o título "...trabalhando juntos", que prometem mais do que "Instagram". |

Os títulos e descriptions ficam todos em `src/content/seo.ts`, então a troca é rápida. O título da home já tem uma alternativa pronta (`HOME_TITLE_AFTER_CITY_CONFIRMED`) para quando a cidade-base for confirmada.

## Outros pontos para o cliente confirmar (não são de posicionamento)

- **Link do Google Maps** (`https://maps.app.goo.gl/gxzx7pBsJGkiKbvG8`, no rodapé em "Belo Horizonte, MG"): confirmar se aponta para um **endereço público do negócio**. Se não, remover o link do rodapé. Em /contato o item "Atendimento" já é só texto ("Atendemos Belo Horizonte e região"), sem link e sem mapa.
- **Lista "Empresas que confiam em nós"** (AgroPet, Espaço Kids, Executive Assessoria Contábil, Mix Tropical, Nery Barber, Vclean): confirmar que todas autorizaram aparecer no site.
- **Depoimentos de barbeiros da Nery Barber:** são de colaboradores de um cliente. Confirmar que o texto foi aprovado por eles para uso público.
