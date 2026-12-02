# SEO: verificação de URLs e próximos passos

Princípio deste documento: **nada abaixo foi adicionado ao site.** FAQ, avaliações, endereço, horário, coordenadas, faixa de preço e cidades atendidas só entram com dado real fornecido pelo cliente.

## 1. Verificação de URLs: `main` x `redesign`

Comparei as rotas por arquivo (`git ls-tree` das duas branches), o sitemap e o servidor de produção da branch (status de cada URL).

**Resultado: nenhuma URL de página mudou ou sumiu. Não é necessário nenhum redirecionamento 301.**

| URL | `main` | `redesign` |
|---|---|---|
| `/` | sim | sim (200) |
| `/sobre` | sim | sim (200) |
| `/servicos` | sim | sim (200) |
| `/depoimentos` | sim | sim (200) |
| `/contato` | sim | sim (200) |
| `/politica-de-privacidade` | sim | sim (200) |
| `/termos-de-servico` | sim | sim (200) |
| `/obrigado` | sim (noindex) | sim (noindex) |
| `/api/contact` | sim | sim |
| `/sitemap.xml` | sim (mesmas 7 URLs) | sim (mesmas 7 URLs) |

**URLs novas**

- `/robots.txt`: **já existia como arquivo na raiz da `main`, mas não era servido (404)**. Agora é gerado por `app/robots.ts` e responde 200.
- `/opengraph-image` e `/twitter-image`: imagem de compartilhamento 1200×630 (antes a imagem OG era o logo).

**Arquivos estáticos removidos** (não são páginas e não estavam no sitemap; hoje respondem 404)

`/home/banner-hero.webp`, `/home/banner-hero-bkp.png`, `/home/banner-our-approach.webp`, `/about/banner-our-story.webp`, `/service/team.webp`, `/contact/map-contact.webp`, `/logo/logo-vertical.png`.

- Eram imagens de apoio do layout antigo, sem equivalente novo. Se algum desses arquivos estiver indexado no Google Imagens ou linkado por terceiros, passará a dar 404: efeito pequeno. **Recomendo não criar redirecionamento** (não há destino equivalente).
- O logo usado em dados estruturados e antes como imagem OG (`/logo/logo-horizontal.png`) continua existindo.

**Mudança de comportamento a acompanhar no Search Console**

- Na `main`, **todas** as páginas declaravam a home como canônica (bug). Agora cada página tem canonical próprio. É o comportamento correto, mas pode levar semanas para o Google reconsolidar. Acompanhar *Páginas → Indexadas* e *Canônica escolhida pelo Google*.
- A URL da home no sitemap passou de `https://www.neryassessoria.com.br/` para `https://www.neryassessoria.com.br` (equivalentes; a raiz é sempre `/`).

**Redirecionamentos no futuro:** se as páginas por serviço (item 2.1) mudarem alguma URL existente, ou se algum slug for renomeado, será preciso configurar `redirects()` em `next.config.ts`. Cada caso será proposto antes de aplicar.

## 2. O que depende de conteúdo do cliente

| # | Item | Por que importa | O que o cliente precisa fornecer | Onde entra no site |
|---|---|---|---|---|
| 2.1 | **Páginas por serviço** (hoje os 6 serviços estão numa lista só, em `/servicos`) | Cada serviço pode responder a uma busca própria ("gestão de Instagram para empresas", "tráfego pago", "gravação de vídeos para empresas"). | Para cada serviço: o que inclui e o que não inclui, para quem serve, como funciona, exemplos reais com autorização, e decisão sobre nomes e escopo (ver `PENDENCIAS-TEXTO.md`, principalmente Google Ads). | Rota `servicos/[slug]`, dados em `src/content/services.ts`, `Service` em JSON-LD por página, sitemap e links internos. **Só criar com texto único**: páginas curtas ou genéricas prejudicam mais do que ajudam. |
| 2.2 | **FAQ visível** | Responde dúvidas antes do contato e ajuda buscadores e assistentes de IA a citar o site. | Perguntas reais que os clientes fazem (preço, contrato, prazo, como funciona a gravação, o que o cliente precisa enviar) e **respostas aprovadas por eles**. | Seção visível em Serviços ou em página própria; só então `FAQPage` em JSON-LD, **com as mesmas perguntas e respostas que estão na tela**. Observação: desde 2023 o Google exibe o rich result de FAQ quase só para sites de governo e saúde; o ganho aqui é de conteúdo e clareza, não de destaque na busca. |
| 2.3 | **Blog / conteúdo** | Capta buscas informativas ("como aumentar seguidores", "quanto custa gestão de Instagram") e mostra autoridade. | Linha editorial (temas), quem escreve e aprova, frequência realista, e casos/dados que possam ser citados com autorização. | `blog/[slug]`, `Article` em JSON-LD com autor real, sitemap, links para os serviços. Evitar textos genéricos. |
| 2.4 | **Endereço e áreas atendidas** (para o LocalBusiness) | Hoje o JSON-LD só tem cidade/UF e a região metropolitana. Sem endereço, o site não vira candidato a resultado local. | **Endereço completo** (ou a informação de que atendem só no local do cliente, e então o endereço pode ficar oculto no Perfil da Empresa), **horário de atendimento**, **coordenadas**, telefone/WhatsApp de contato oficial, e a **lista real de cidades/bairros atendidos**. Faixa de preço só se quiserem informar. | `src/lib/jsonld.ts` (`address`, `geo`, `openingHoursSpecification`, `areaServed`), rodapé e `/contato`. **Não criar páginas por cidade sem atendimento real nem sem conteúdo próprio** (isso vira "página de entrada" e é penalizado). |
| 2.5 | **Perfil da Empresa no Google** | É o principal ativo de busca local e alimenta o mapa. | Quem é o dono do perfil, categoria principal, fotos, horário, e o link do perfil. Nome, endereço e telefone **iguais aos do site**. | Link do perfil em `sameAs` (JSON-LD) e no rodapé. |
| 2.6 | **Avaliações reais** | Prova social, e base para `Review`/`AggregateRating`. | Avaliações verdadeiras (de preferência no Google), com fonte, data e autorização para exibir nome. | Bloco visível de avaliações; só então marcar `Review`/`AggregateRating`, **somente com avaliações reais e visíveis na página**. Hoje há 2 depoimentos, sem foto. |
| 2.7 | **Cases e resultados** | Conteúdo forte e linkável; sustenta as promessas do site. | Para cada case: cliente (autorizado), problema, o que foi feito, **número com fonte**, e mídia autorizada. | Páginas `cases/[slug]` ou seção em Depoimentos, usando `src/content/results.ts` (número só aparece com fonte e autorização). |
| 2.8 | **Dados institucionais e equipe** | Reforça confiança (quem está por trás). | Razão social/CNPJ (se quiserem exibir), nomes e funções da equipe, fotos autorizadas, ano de fundação. | Página Sobre, rodapé, `Organization` (`legalName`, `foundingDate`, `founder`/`employee`), somente com dado real. |
| 2.9 | **Mídia real com descrição** | Imagens e vídeos reais ajudam a página e o Google Imagens. | Arquivos com crédito e autorização (ver `CLOUDINARY.md`) e uma frase descritiva para cada um (vira o `alt`). | `src/content/media.ts` (já exige `alt`, crédito e autorização). Para vídeos-chave, `VideoObject` é opcional (título, descrição, data e capa). |
| 2.10 | **Presença externa** | Sinais de confiança e backlinks. | Outras redes que realmente usam (YouTube, TikTok, LinkedIn), diretórios locais (Bing Places, Apple Maps) e parcerias que queiram citar o site. | `sameAs` em `src/content/site.ts` e `src/lib/jsonld.ts`. |
| 2.11 | **Posicionamento e título da home** | Define para quais buscas o site se candidata. | Respostas de `PENDENCIAS-TEXTO.md` (Google Ads? só Instagram?) e a **cidade-base** confirmada. | `src/content/seo.ts` (`HOME_TITLE_AFTER_CITY_CONFIRMED`) e os textos listados lá. |

## 3. O que não depende de conteúdo (pode ser feito depois do deploy)

1. Verificar o domínio e enviar o sitemap no **Google Search Console** (e no Bing Webmaster Tools).
2. Validar os dados estruturados no [Teste de Resultados Ricos](https://search.google.com/test/rich-results) e no [validador do Schema.org](https://validator.schema.org/).
3. Acompanhar Core Web Vitals reais (Vercel Speed Insights, com consentimento) e o relatório do Search Console.
4. Revisar a mudança de canônicas (item 1 acima) 2 a 4 semanas depois do deploy.
5. Atualizar o `lastModified` de cada página em `src/content/seo.ts` quando o conteúdo mudar.

## 4. O que NÃO foi adicionado (e por quê)

| Não adicionado | Motivo |
|---|---|
| `FAQPage` | Não há FAQ visível na página. |
| `Review` / `AggregateRating` | Não há avaliações reais e visíveis; os 2 depoimentos não têm fonte verificável. |
| Endereço, horário, coordenadas, faixa de preço | Não foram fornecidos pelo cliente; os valores antigos (horário, "$$", coordenadas de Sabará) eram não verificáveis e foram removidos. |
| Cidades ou bairros atendidos | Não foram fornecidos; só consta "Belo Horizonte e região" (texto já publicado pelo site). |
| Páginas por serviço, por cidade e blog | Dependem de conteúdo próprio; páginas finas ou duplicadas fazem mal ao SEO. |
