# Relatório do redesign: Nery Assessoria Marketing

Branch `redesign` (um commit por fase, mais as correções das revisões e os ajustes pós-aprovação). **Sem merge e sem deploy.** Tudo foi verificado em build de produção local (`pnpm build` + `pnpm start`).

Documentos desta pasta:

| Arquivo | Para quê |
|---|---|
| `RELATORIO.md` | Este relatório. |
| `direcoes.md` | As duas direções criativas, a decisão do híbrido e a Direção B pura como alternativa. |
| `CLOUDINARY.md` | Como entrar com fotos e vídeos do cliente. |
| `PENDENCIAS-TEXTO.md` | Todas as ocorrências de "Google / Facebook / Instagram / tráfego" para o cliente confirmar o posicionamento. |
| `TESTE-EMAIL.md` | Roteiro para testar o envio real de e-mail num deploy de preview. |
| `SEO-PROXIMOS-PASSOS.md` | Verificação de URLs (`main` x `redesign`) e o que depende de conteúdo do cliente para avançar no SEO. |

## 1. Resumo

- Site refeito sobre a **Direção A "Pauta"** (claro, tipográfico, roxo exato da marca, Manrope, logo atual) com a **faixa de quadros 9:16 da Direção B** como elemento do hero, sobre `--brand-deep`. A pauta da semana foi descartada. A Direção B pura continua registrada em `direcoes.md` como alternativa.
- Home e páginas internas usam os mesmos tokens e componentes base. Não há cartões iguais em grade.
- A mídia do cliente entra por slots tipados (`<Media>`, `<WorkStrip>`, `<TeamPhoto>`, `<SpaceGallery>`) com `alt`, crédito e autorização no dado.
- **Placeholders só aparecem em dev e preview.** Em produção, slots sem mídia publicável e blocos `[PLACEHOLDER]` são omitidos (ver seção 3.1). Sem a faixa 9:16, o hero vira texto em largura boa.
- O site **ainda depende do cliente** para ficar completo (mídia, resultados, prazo, dados da empresa), mas já pode ser visto em produção sem aparência de "em construção".

## 2. Antes e depois

### Métricas (Lighthouse mobile, build de produção local, throttling simulado)

| | Antes (só a home foi medida) | Depois (modo produção) |
|---|---|---|
| Performance | 81 | **100** em todas as páginas |
| Acessibilidade | 97 | **100** |
| Boas práticas | 96 | **100** |
| SEO | 100 | **100** |
| LCP | 5,3 s | **0,8 s** |
| TBT / CLS | 40 ms / 0 | 10 a 30 ms / 0 |
| JS estático (`.next/static/chunks`) | 1,3 MB | cerca de 1,1 MB |

Páginas medidas no "depois": home, sobre, serviços, depoimentos, contato e política de privacidade, **em modo produção** (sem placeholders).

**Leitura honesta dos números:** o "depois" foi medido **sem fotos nem vídeos**, porque ainda não há material. Quando o material real chegar, as métricas vão piorar. O orçamento combinado (capa de vídeo até ~100 KB, fotos até ~200 KB em AVIF/WebP, nenhum vídeo antes de ficar visível, LCP mobile abaixo de 2,5 s) precisa ser medido de novo (ver seção 4). Também foi medido em `localhost`, não na Vercel.

A queda de "Boas práticas" de 96 no "antes" era o script do Vercel Speed Insights dando 404 em `localhost`. No "depois" ele só carrega após consentimento.

### Capturas (não ficam mais no repositório)

As capturas em PNG **não são versionadas** (`docs/redesign/**/*.png` está no `.gitignore`), só os `.md`. Elas continuam no disco local da máquina onde foram geradas:

- **Antes:** `docs/redesign/antes/`. Limitações: o Chrome headless da época não respeitou 375 px (usei 500 px), a home desktop saiu quase vazia porque as animações antigas ainda não tinham rodado, e só sobre/serviços/depoimentos/contato estão legíveis.
- **Depois:** `docs/redesign/depois/`, 5 páginas em 375, 768 e 1440 px (`-topo` é o recorte da primeira dobra), em modo produção, com as animações de entrada já executadas.

Para compartilhar com o cliente, enviar a pasta por Drive ou similar. Se alguém precisar regerar, as capturas são simples (Chrome headless + `puppeteer-core`, viewport 375/768/1440, esperar ~1,5 s).

### Peso do repositório e dependências

- Removidas imagens sem uso: `banner-our-story` (1,1 MB), `banner-our-approach` (612 KB), `team` (455 KB), `banner-hero` (360 KB), `banner-hero-bkp.png` (1,3 MB), `logo-vertical.png` e a imagem de mapa de `/contato` (ver 3.2). As imagens grandes não foram "comprimidas" porque deixaram de ser usadas.
- Dependências removidas: `@heroicons/react`, `react-icons`, `material-symbols`, `framer-motion`, `react-toastify`, `autoprefixer`. Os ícones agora são só `lucide-react`.
- Dependência adicionada: `@fontsource/manrope`, só para ler o arquivo `.woff` da Manrope ao gerar a imagem OG (o gerador não aceita WOFF2 nem lê a fonte do `next/font`).

## 3. O que mudou

### Por fase

| Fase | Resumo |
|---|---|
| 0 | Linha de base: build, Lighthouse da home, capturas. |
| 1 | Canonical e Open Graph por página; `<main>` único; classes inexistentes corrigidas; `tailwind.config.ts` legado removido; `/api/contact` com escape de HTML, limites de tamanho, rate limit e erros genéricos; nav sem `menubar`/`menuitem`, com `aria-current`. |
| 2 | Duas direções criativas e recomendação (`direcoes.md`). |
| 3 | Tokens no `@theme`; `Button`, `Container`, `Section`; header sólido com um CTA; rodapé AA; home e páginas internas; slots de mídia e placeholders; integração Cloudinary por variável de ambiente; ícones em uma biblioteca. |
| 4 | `Reveal` (CSS + `IntersectionObserver`): fade com deslocamento curto, uma vez, com `stagger` discreto; só `transform`/`opacity`; nada anima com `prefers-reduced-motion`; transição de página com blur removida. Verificado no navegador. |
| 5 | `pageMetadata()` com title, description, canonical, Open Graph e Twitter; imagem OG 1200×630; JSON-LD (Organization, WebSite, ProfessionalService, 6 Service); `robots.ts` (o `robots.txt` da raiz dava 404); sitemap com datas; títulos e descriptions em `src/content/seo.ts`. |
| 6 | `trackEvent` único; GA4 via `next/script` só após consentimento; eventos `whatsapp_click` (com origem do botão) e `form_submit`; aviso de cookies; formulário sem toast, sem `aria-live` duplicado, com foco no primeiro campo inválido. |
| 7 | Limpeza de imagens e dependências; teclado, skip link e foco do menu mobile verificados; Lighthouse final. |
| 8 | Revisões `code-review`, `security-review` e `simplify`; este relatório. |
| Ajustes pós-aprovação | Modo produção sem placeholders, lista de empresas, mapa removido, e-mail documentado, capturas fora do repositório (itens 3.1 a 3.4); dissuasão de arrastar mídia, verificação de URLs e imagem OG em Manrope (itens 3.5 e 3.6). |

### 3.1 Modo produção: placeholders só em dev e preview

Regra (`src/lib/env.ts`): na Vercel manda `VERCEL_ENV` (`production` esconde; `preview` e `development` mostram), porque previews também rodam com `NODE_ENV=production`. Fora da Vercel vale `NODE_ENV`. `SHOW_PLACEHOLDERS=1` força a exibição (útil para revisar localmente um build de produção).

| Onde | Dev / preview | Produção |
|---|---|---|
| Slot de mídia sem arquivo, `alt`, crédito ou autorização (`<Media>`) | Caixa tracejada marcada | Omitido |
| Hero sem faixa 9:16 | Faixa com placeholders | Texto em coluna de largura boa (sem buraco) |
| Seção "Equipe" (home), "Onde o trabalho acontece" (Sobre), "Exemplos de trabalho" (Serviços) | Visíveis | Seção inteira omitida se não há mídia; a foto da equipe ausente vira coluna de texto |
| "Resultados" (home e /depoimentos) | Blocos `[PLACEHOLDER: dado real aqui]` | Omitido até haver valor, fonte e autorização |
| "O que acontece depois de enviar" (/contato) | `[PLACEHOLDER: prazo real]` | Omitido até `RESPONSE_TIME` (em `src/content/site.ts`) ser preenchido |
| Frase da página de obrigado | "em [PLACEHOLDER: prazo real]" | "em breve" (ou o prazo, se preenchido) |
| Marcador `[REVISAR COM JURÍDICO]` do aviso de cookies | Visível | Oculto |

Verificado: build com `VERCEL_ENV=production` e com `NODE_ENV=production` sem marcadores em nenhuma página; build com `VERCEL_ENV=preview` mostra tudo. **Cuidado:** o aviso de cookies só aparece se houver `NEXT_PUBLIC_GA_MEASUREMENT_ID`. Como o marcador jurídico some em produção, **não defina o ID do GA4 em Production antes da revisão jurídica do texto.**

### 3.2 Lista de empresas e mapa

- "Empresas que confiam em nós" passou a uma grade (2 colunas no mobile, 3 no desktop), sem "Vclean" sozinho na segunda linha, e **ficou só na Home** (saiu de /contato).
- O mapa de /contato era uma ilustração, não um mapa real com endereço público. Foi removido (imagem apagada). "Atendimento" em /contato é só o texto "Atendemos Belo Horizonte e região", sem link.

### 3.3 E-mail

`TESTE-EMAIL.md` descreve como testar o envio real num preview (chave só no ambiente Preview da Vercel, domínio verificado, roteiro de 8 testes). A rota agora cria o cliente do Resend sob demanda: sem `RESEND_API_KEY`, o build e o preview não quebram; a rota responde 500 e registra o motivo.

### 3.4 Capturas fora do repositório

Ver "Capturas" na seção 2. **Atenção ao histórico:** os PNGs continuam nos commits anteriores da branch (cerca de 10 MB). Para que **não entrem na história da `main`, faça o merge com squash** (`Squash and merge`). Reescrever o histórico da branch (`filter-repo`) só faz sentido se alguém precisar manter os commits por fase sem os PNGs; não foi feito.

### 3.5 Dissuasão de arrastar mídia

**É apenas dissuasão. Não impede copiar as imagens**: quem quiser pega o arquivo pelo "Salvar imagem como" (o clique direito continua livre, de propósito), pelas ferramentas do navegador, pela aba Rede, por captura de tela ou direto da URL (o Cloudinary entrega as imagens publicamente). Vídeo: `nodownload` só esconde o item do menu do player, e como o site usa um botão próprio de pausa (sem controles nativos), o efeito prático é pequeno. Se a proteção de imagem for um requisito de verdade, o caminho é outro (marca d'água na origem, URLs assinadas/limitadas no Cloudinary), e ainda assim nada impede captura de tela.

O que foi feito:

- Todos os `<img>`/`<Image>` e todos os links (`<a>`/`<Link>`) têm `draggable="false"`; o CSS global tem `-webkit-user-drag: none` em `img` e `a`, e `user-select: none` **somente em `img`**.
- Os `<video>` têm `controlsList="nodownload"` e `disablePictureInPicture`.
- **Não** foram bloqueados o clique direito nem a seleção de texto, e **não** se usou `pointer-events: none` em links ou botões.
- Efeito colateral aceito: os links também deixam de poder ser arrastados para a barra de favoritos ou de abas.

Verificado no navegador (home, contato e depoimentos): 100% das imagens e dos links com `draggable="false"` e `-webkit-user-drag: none`; `user-select: none` só nas imagens (corpo e títulos continuam `auto`); texto selecionável; evento de clique direito **não** cancelado; nenhum link ou botão com `pointer-events: none`. Repetidos e aprovados: teclado (skip link, foco visível em todas as paradas, menu mobile que prende e devolve o foco), links, formulário (erros, foco, envio) e eventos de medição. Lint, build e Lighthouse (6 páginas: 100/100/100/100, LCP 0,8 s).

Não verificado no DOM: os atributos do `<video>`, porque ainda não há vídeo publicável (em produção o slot fica omitido). Estão no código (`video-layer.tsx`) e passam no TypeScript; conferir quando o primeiro vídeo real entrar.

### 3.6 URLs e imagem OG

- **Rotas:** nenhuma página mudou ou sumiu entre `main` e `redesign`, então não há 301 a aplicar. Detalhes (inclusive os arquivos estáticos removidos, que dão 404, e a mudança de canônicas) em `SEO-PROXIMOS-PASSOS.md`.
- **Imagem OG:** agora usa a **Manrope** (pesos 800 e 500), a mesma fonte dos títulos do site, em vez da fonte padrão do gerador. Texto, logo e cores não mudaram.

## 4. Pós-deploy (checklist)

1. **Validar os dados estruturados** no [Teste de Resultados Ricos do Google](https://search.google.com/test/rich-results) e no [validador do Schema.org](https://validator.schema.org/). Hoje só foi conferido que o JSON é válido; o LocalBusiness ainda não tem endereço (ver seção 5).
2. **Criar ou verificar o Perfil da Empresa no Google** e alinhar nome, telefone, cidade e área de atendimento com o site.
3. **Atualizar o `lastModified`** de cada página em `src/content/seo.ts` quando o conteúdo dela mudar (o sitemap lê dali).
4. **Testar o e-mail real** em preview (`TESTE-EMAIL.md`) e só depois criar `RESEND_API_KEY` em Production.
5. Definir `NEXT_PUBLIC_GA_MEASUREMENT_ID` na Vercel **depois da revisão jurídica do aviso de cookies**, marcar `whatsapp_click` e `form_submit` como eventos-chave no GA4 e conferir o DebugView.
6. Enviar o sitemap no Search Console.
7. **Cloudinary:** ao receber o cloud name, testar **um vídeo real** (capa, `preload="none"`, início da reprodução só quando visível) antes de cadastrar o restante. As URLs ainda não foram testadas contra uma conta real (`CLOUDINARY.md`).
8. Rodar o Lighthouse mobile de novo com o material real e comparar com o orçamento acima.

## 5. Pendências do cliente

**Conteúdo**
- Posts e vídeos verticais (6 a 8, com capa), foto da equipe e 3 fotos do espaço, cada um com crédito e autorização (quem autorizou, data, e se vale para rosto, logo ou ambos). Enquanto não chegam, essas seções ficam ocultas em produção.
- Resultados reais com número, fonte e autorização.
- Autorização do uso das fotos do Samuel e do Igor (hoje os depoimentos aparecem sem foto).
- **Prazo real de resposta**, para preencher `RESPONSE_TIME` em `src/content/site.ts` (por exemplo, "em até 1 dia útil"). O antigo "até 24 horas" foi removido por ser um dado sem confirmação.
- Autorização para exibir os nomes das empresas parceiras e, se quiserem, seus logos.
- **Posicionamento do texto** (Google Ads? só Instagram?): ver `PENDENCIAS-TEXTO.md`. Nenhum texto foi alterado por conta própria.

**Dados da empresa**
- Endereço completo, horário de atendimento, coordenadas e faixa de preço, **somente se existirem e forem reais**, para completar o LocalBusiness. Foram removidos do JSON-LD o horário "Seg–Sex 9h–18h", a faixa "$$" e coordenadas de Sabará, porque não eram verificáveis.
- Confirmar se o link do Google Maps do rodapé aponta para um endereço público; se não, removê-lo.
- **Cidade-base:** quando confirmada, trocar o título da home por "Assessoria de Marketing em BH | Nery Assessoria" (`HOME_TITLE_AFTER_CITY_CONFIRMED` em `src/content/seo.ts`; hoje não está em uso).

**Contas e chaves**
- Conta no Cloudinary e o **cloud name** (público; nenhuma chave de API é necessária).
- ID de medição do GA4.
- Domínio verificado e chave do Resend (`TESTE-EMAIL.md`).

**Jurídico**
- Revisar o texto do aviso de cookies (hoje marcado `[REVISAR COM JURÍDICO]` em dev e preview).
- Atualizar a Política de Privacidade para citar os cookies de medição (Google Analytics) e o Vercel Speed Insights. O texto legal existente não foi alterado nem reescrito.

## 6. Riscos conhecidos

1. **Páginas mais "magras" até o material chegar.** Em produção, sem mídia, a home perde a faixa 9:16, a seção de equipe e os resultados; Sobre perde a foto e a galeria; Serviços perde "Exemplos de trabalho"; /contato perde o bloco "depois de enviar". O visual fica mais simples (o hero é só texto) mas sem aparência de rascunho. A faixa 9:16, que é o elemento memorável do hero, só aparece com material publicável.
2. **Métricas otimistas.** O Lighthouse foi medido sem mídia e em `localhost` (throttling simulado). Os valores em produção com material real vão ser menores.
3. **Aviso de cookies depende do GA4.** Sem `NEXT_PUBLIC_GA_MEASUREMENT_ID`, o aviso não aparece e nenhum script de terceiros carrega, **inclusive o Speed Insights** (também só carrega após consentimento). Como o marcador jurídico fica oculto em produção, defina o ID do GA4 em Production só depois da revisão jurídica.
4. **Rate limit do formulário é em memória e por instância.** Na Vercel, com várias instâncias, ele só freia abuso básico, e a chave vem de `x-forwarded-for`. Para proteção real, usar um store compartilhado (Upstash ou KV) ou Turnstile.
5. **E-mail real e Cloudinary não testados.** O envio pelo Resend foi interceptado nos testes; as URLs do Cloudinary seguem a documentação, e o início da reprodução de vídeo não foi exercitado com vídeo real.
6. **JSON-LD sem endereço de rua:** o Google não deve tratar o site como negócio local com rich result até haver dados reais. Sem FAQ visível nem avaliações exibidas, não foram marcados `FAQPage` nem `Review`.
7. **Dissuasão de arrastar não protege as imagens** (ver 3.5), e os atributos do `<video>` ainda não foram conferidos com vídeo real.
8. **Skills ausentes no ambiente:** `audit-suite`, `ui-design-review`, `seo-audit` e `seo-aeo-geo-ultimate` não estavam instaladas. Seguiram-se os checklists escritos no prompt, e os resultados dessas skills não estão aqui. `frontend-design` foi usada na Fase 2.
9. Páginas de política de privacidade e termos não tiveram o conteúdo revisado, apenas o estilo.
10. **PNGs no histórico da branch** (cerca de 10 MB): usar merge com squash (ver 3.4).

## 7. Revisões finais

- **`code-review` (nível high, `main...redesign`):** 10 achados. **Corrigidos:** escape do JSON-LD que não escapava (a barra invertida tinha se perdido; agora o `<` vira `<`, comprovado com teste); `/api/contact` ignorava o `{ error }` devolvido pelo Resend (lead perdido em silêncio) e quebrava com corpo JSON que não é objeto; `/obrigado` estava em `disallow` e em `noindex` ao mesmo tempo (agora só `noindex`); vídeo não tocava na primeira vez que ficava visível; "falta arquivo" ignorava a URL resolvida do Cloudinary; retirar o consentimento não apagava os cookies `_ga`. **Não alterados:** o rate limit por `x-forwarded-for` (risco 4). Os placeholders visíveis em produção, apontados na época, foram tratados depois (seção 3.1).
- **`security-review`:** nenhuma vulnerabilidade com confiança alta. Conferidos: escape do HTML do e-mail, `replyTo` validado pelo zod, JSON-LD, script inline do GA4 (ID validado por regex), `localStorage` do consentimento, URLs de mídia, caminho do OG e ausência de chaves no repositório.
- **`simplify`:** 4 agentes (reuso, simplificação, eficiência, altitude). Aplicado e verificado de novo; ver seção 8.

## 8. Simplificação

**Aplicado**
- **Código morto removido:** `tag.tsx`, `card.tsx` (sem nenhum import), variantes `outline` e `light` do `Button`, props `ariaLabel`, `disabled`, `target` e `rel` que ninguém passava, `.text-gradient`, `--font-heading`, `--duration-fast`/`--duration-base` e os 5 aliases legados de cor (as páginas legais passaram de `text-primary` para `text-brand-deep`, o mesmo valor). Só existe agora um vocabulário de tokens.
- **Dados em um lugar só (`src/content/site.ts`):** e-mail, telefone, Instagram, Facebook, mapa e a lista de navegação, que estava em três lugares (header, menu mobile e rodapé). O Facebook tinha duas URLs diferentes (rodapé com `?mibextid`, JSON-LD sem); agora é uma só. O rodapé lista os serviços a partir de `content/services.ts` (os rótulos já tinham divergido).
- **Mídia:** `<Media>` virou Server Component, e só o vídeo (`video-layer.tsx`) vai ao cliente, junto com um `image-layer.tsx` compartilhado. A URL é resolvida uma vez (antes eram 3 vezes por imagem). O gate `isPublishable` ganhou uma checagem de escopo tipada (`rosto`, `logo`, `rosto-e-logo`, `geral`) no lugar do regex.
- **Medição:** `CookieBanner` e `Analytics` só são renderizados quando há `NEXT_PUBLIC_GA_MEASUREMENT_ID` (antes iam ao bundle de toda visita). O evento `whatsapp_click` sem `data-origin` agora registra `desconhecido` em vez de adivinhar pelo id de uma seção qualquer, e a origem do link de contato vem do dado, não de um `if` pelo rótulo.
- Pequenas limpezas de API: props de `TeamPhoto`, `SpaceGallery`, `WorkSection` e larguras do Cloudinary que nunca variavam.

**Não aplicado (e por quê)**
- Um único `IntersectionObserver` para o `Reveal` e para os vídeos: são poucos usos por página e o ganho é pequeno frente ao risco de mexer no que já foi testado.
- Atraso do `stagger` limitado a 6 filhos (regras `:nth-child`): o 7º item entra junto com o 6º, sem quebrar nada. Se a lista de depoimentos crescer muito, vale passar o índice por `--i`.
- `SectionTitle` e `PendingBox` compartilhados, helper de classe de foco, `data-track="whatsapp"` no lugar do seletor por URL e contexto CSS de `onDark`: mudariam muitos arquivos já aprovados visualmente, para ganho de manutenção moderado. Ficam como melhoria futura.
- `HOME_TITLE_AFTER_CITY_CONFIRMED` em `src/content/seo.ts`: o agente o apontou como constante sem uso, mas ela é intencional (título pronto para trocar quando a cidade-base for confirmada).
- Geração do OG em `readFile`: a rota é estática (gerada no build), então o custo não ocorre em runtime.

## 9. Como rodar

```bash
pnpm install
pnpm dev                    # desenvolvimento (placeholders visíveis)
pnpm build && pnpm start    # build de produção (placeholders ocultos)
SHOW_PLACEHOLDERS=1 pnpm build && pnpm start   # build de produção com placeholders visíveis
```

Variáveis em `.env.example`: `RESEND_API_KEY`, `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `NEXT_PUBLIC_GA_MEASUREMENT_ID` (todas opcionais para rodar localmente; sem a primeira, o formulário não envia e-mail) e `SHOW_PLACEHOLDERS`.
