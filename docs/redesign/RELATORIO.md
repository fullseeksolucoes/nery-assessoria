# Relatório do redesign: Nery Assessoria Marketing

Branch `redesign` (9 commits a partir de `main`). **Sem merge e sem deploy.** Tudo foi verificado em build de produção local (`pnpm build` + `pnpm start`).

## 1. Resumo

- Site refeito sobre a **Direção A "Pauta"** (claro, tipográfico, roxo exato da marca, Manrope, logo atual) com a **faixa de quadros 9:16 da Direção B** como elemento do hero, sobre `--brand-deep`. A pauta da semana foi descartada. A Direção B pura continua registrada em `direcoes.md` como alternativa.
- Home e páginas internas usam os mesmos tokens e componentes base. Não há cartões iguais em grade.
- A mídia do cliente entra por slots tipados (`<Media>`, `<WorkStrip>`, `<TeamPhoto>`, `<SpaceGallery>`) com `alt`, crédito e autorização no dado. Sem isso, o site mostra placeholders marcados.
- **O site ainda NÃO está pronto para publicar:** há placeholders visíveis de propósito (ver seção 5).

## 2. Antes e depois

### Métricas (Lighthouse mobile, build de produção local, throttling simulado)

| | Antes (só a home foi medida) | Depois |
|---|---|---|
| Performance | 81 | **100** em todas as páginas |
| Acessibilidade | 97 | **100** |
| Boas práticas | 96 | **100** |
| SEO | 100 | **100** |
| LCP | 5,3 s | **0,8 a 0,9 s** |
| TBT / CLS | 40 ms / 0 | 20 a 50 ms / 0 |
| JS estático (`.next/static/chunks`) | 1,3 MB | 1,1 MB |

Páginas medidas no "depois": home, sobre, serviços, depoimentos, contato e política de privacidade.

**Leitura honesta dos números:** o "depois" foi medido com **placeholders** no lugar das fotos e vídeos. Quando o material real chegar, as métricas vão piorar. O orçamento combinado (capa de vídeo até ~100 KB, fotos até ~200 KB em AVIF/WebP, nenhum vídeo antes de ficar visível, LCP mobile abaixo de 2,5 s) precisa ser medido de novo (ver seção 4).

A queda de "Boas práticas" de 96 no "antes" era o script do Vercel Speed Insights dando 404 em `localhost`. No "depois" ele só carrega após consentimento.

### Capturas

- **Antes:** `docs/redesign/antes/` (375/500 px e 1440 px). Limitações: o Chrome headless da época não respeitou 375 px (usei 500 px), a home desktop saiu quase vazia porque as animações antigas ainda não tinham rodado, e só sobre/serviços/depoimentos/contato estão legíveis.
- **Depois:** `docs/redesign/depois/`, 5 páginas em 375, 768 e 1440 px (`-topo` é o recorte da primeira dobra), com as animações de entrada já executadas.

### Peso do repositório e dependências

- Removidas imagens sem uso: `banner-our-story` (1,1 MB), `banner-our-approach` (612 KB), `team` (455 KB), `banner-hero` (360 KB), `banner-hero-bkp.png` (1,3 MB) e `logo-vertical.png`. As quatro imagens grandes não foram "comprimidas" porque deixaram de ser usadas.
- Dependências removidas: `@heroicons/react`, `react-icons`, `material-symbols`, `framer-motion`, `react-toastify`, `autoprefixer`. Os ícones agora são só `lucide-react`.

## 3. O que mudou, por fase

| Fase | Resumo |
|---|---|
| 0 | Linha de base: build, Lighthouse da home, capturas. |
| 1 | Canonical e Open Graph por página; `<main>` único; classes inexistentes corrigidas; `tailwind.config.ts` legado removido; `/api/contact` com escape de HTML, limites de tamanho, rate limit e erros genéricos; nav sem `menubar`/`menuitem`, com `aria-current`. |
| 2 | Duas direções criativas e recomendação (`direcoes.md`). |
| 3 | Tokens no `@theme`; `Button`, `Container`, `Section`, `Card`, `Tag`; header sólido com um CTA; rodapé AA; home e páginas internas; slots de mídia e placeholders; integração Cloudinary por variável de ambiente; ícones em uma biblioteca. |
| 4 | `Reveal` (CSS + `IntersectionObserver`): fade com deslocamento curto, uma vez, com `stagger` discreto; só `transform`/`opacity`; nada anima com `prefers-reduced-motion`; transição de página com blur removida. Verificado no navegador. |
| 5 | `pageMetadata()` com title, description, canonical, Open Graph e Twitter; imagem OG 1200×630; JSON-LD (Organization, WebSite, ProfessionalService, 6 Service); `robots.ts` (o `robots.txt` da raiz dava 404); sitemap com datas; títulos e descriptions em `src/content/seo.ts`. |
| 6 | `trackEvent` único; GA4 via `next/script` só após consentimento; eventos `whatsapp_click` (com origem do botão) e `form_submit`; aviso de cookies; formulário sem toast, sem `aria-live` duplicado, com foco no primeiro campo inválido. |
| 7 | Limpeza de imagens e dependências; teclado, skip link e foco do menu mobile verificados; Lighthouse final. |
| 8 | Revisões `code-review`, `security-review` e `simplify`; este relatório. |

Verificações feitas no navegador (com requisições externas e o envio de e-mail interceptados): nenhum pedido externo antes do consentimento; GA4 só após "Aceitar"; `whatsapp_click` com `origin:"hero"`; `form_submit` no envio; "Recusar" não carrega nada e a escolha persiste; foco no primeiro campo inválido; zero `role="alert"` e zero `aria-live` nos campos; skip link leva ao `main`; o menu mobile prende o foco e o devolve ao botão.

## 4. Pós-deploy (checklist)

1. **Validar os dados estruturados** no [Teste de Resultados Ricos do Google](https://search.google.com/test/rich-results) e no [validador do Schema.org](https://validator.schema.org/). Hoje só foi conferido que o JSON é válido; o LocalBusiness ainda não tem endereço (ver seção 5).
2. **Criar ou verificar o Perfil da Empresa no Google** e alinhar nome, telefone, cidade e área de atendimento com o site.
3. **Atualizar o `lastModified`** de cada página em `src/content/seo.ts` quando o conteúdo dela mudar (o sitemap lê dali).
4. Definir `NEXT_PUBLIC_GA_MEASUREMENT_ID` na Vercel, marcar `whatsapp_click` e `form_submit` como eventos-chave no GA4 e conferir o DebugView.
5. Enviar o sitemap no Search Console.
6. **Cloudinary:** ao receber o cloud name, testar **um vídeo real** (capa, `preload="none"`, início da reprodução só quando visível) antes de cadastrar o restante. As URLs ainda não foram testadas contra uma conta real (`docs/redesign/CLOUDINARY.md`).
7. Rodar o Lighthouse mobile de novo com o material real e comparar com o orçamento acima.

## 5. Pendências do cliente

**Conteúdo**
- Posts e vídeos verticais (6 a 8, com capa), foto da equipe e 3 fotos do espaço, cada um com crédito e autorização (quem autorizou, data, e se vale para rosto, logo ou ambos).
- Resultados reais com número, fonte e autorização (hoje, 3 blocos `[PLACEHOLDER: dado real aqui]`).
- Autorização do uso das fotos do Samuel e do Igor (hoje os depoimentos aparecem sem foto).
- **Prazo real de resposta** (hoje `[PLACEHOLDER: prazo real]` no Contato e na página de obrigado). O antigo "até 24 horas" foi removido por ser um dado sem confirmação.
- Autorização para exibir os nomes das empresas parceiras e, se quiserem, seus logos.

**Dados da empresa**
- Endereço completo, horário de atendimento, coordenadas e faixa de preço, **somente se existirem e forem reais**, para completar o LocalBusiness. Foram removidos do JSON-LD o horário "Seg–Sex 9h–18h", a faixa "$$" e coordenadas de Sabará, porque não eram verificáveis.
- **Cidade-base:** quando confirmada, trocar o título da home por "Assessoria de Marketing em BH | Nery Assessoria" (`HOME_TITLE_AFTER_CITY_CONFIRMED` em `src/content/seo.ts`; hoje não está em uso).

**Contas e chaves**
- Conta no Cloudinary e o **cloud name** (público; nenhuma chave de API é necessária).
- ID de medição do GA4.

**Jurídico**
- Revisar o texto do aviso de cookies (marcado `[REVISAR COM JURÍDICO]` no próprio aviso).
- Atualizar a Política de Privacidade para citar os cookies de medição (Google Analytics) e o Vercel Speed Insights. O texto legal existente não foi alterado nem reescrito.

## 6. Riscos conhecidos

1. **Placeholders visíveis em produção.** Se a branch for publicada como está, os visitantes verão caixas tracejadas "Placeholder · 9:16", `[PLACEHOLDER: prazo real]`, `[PLACEHOLDER: dado real aqui]` e `[REVISAR COM JURÍDICO]`. É intencional até o material chegar. **Não publicar sem trocar ou esconder esses itens.**
2. **Métricas otimistas.** Todo o Lighthouse foi medido com placeholders e em `localhost` (throttling simulado). Os valores de produção vão ser menores.
3. **Aviso de cookies depende do GA4.** Sem `NEXT_PUBLIC_GA_MEASUREMENT_ID`, o aviso não aparece e nenhum script de terceiros carrega, **inclusive o Speed Insights** (também só carrega após consentimento).
4. **Rate limit do formulário é em memória e por instância.** Na Vercel, com várias instâncias, ele só freia abuso básico, e a chave vem de `x-forwarded-for`. Para proteção real, usar um store compartilhado (Upstash ou KV) ou Turnstile.
5. **Cloudinary não testado** contra conta real (URLs seguem a documentação). O ajuste de início da reprodução de vídeo (corrigido na revisão de código) também não foi exercitado com vídeo real, porque não há vídeo ainda.
6. **JSON-LD sem endereço de rua:** o Google não deve tratar o site como negócio local com rich result até haver dados reais. Sem FAQ visível nem avaliações exibidas, não foram marcados `FAQPage` nem `Review`.
7. **Imagem OG** usa a fonte padrão do gerador (não a Manrope).
8. **Tokens legados** (`--color-primary`, `--color-accent`, `--color-background`, `--color-foreground`, `--color-muted`) continuam como aliases, porque páginas legais e o formulário ainda os usam. Dá para migrar depois.
9. **Skills ausentes no ambiente:** `audit-suite`, `ui-design-review`, `seo-audit` e `seo-aeo-geo-ultimate` não estavam instaladas. Seguiram-se os checklists escritos no prompt, e os resultados dessas skills não estão aqui. `frontend-design` foi usada na Fase 2.
10. **Peso do repositório:** as capturas em `docs/redesign` somam cerca de 10 MB. Se incomodar, mover para fora do repositório antes do merge.
11. Páginas de política de privacidade e termos não tiveram o conteúdo revisado, apenas o estilo.

## 7. Revisões finais

- **`code-review` (nível high, `main...redesign`):** 10 achados. **Corrigidos** (commit `9e96aa2`): escape do JSON-LD que não escapava (`"<"` virava `<`; agora é `"\\u003c"`, comprovado com teste); `/api/contact` ignorava o `{ error }` devolvido pelo Resend (lead perdido em silêncio) e quebrava com corpo JSON que não é objeto; `/obrigado` estava em `disallow` e em `noindex` ao mesmo tempo (agora só `noindex`); vídeo não tocava na primeira vez que ficava visível; "falta arquivo" ignorava a URL resolvida do Cloudinary; retirar o consentimento não apagava os cookies `_ga`. **Não alterados:** os placeholders visíveis (são intencionais, ver risco 1), o rate limit por `x-forwarded-for` (risco 4) e o peso das capturas (risco 10).
- **`security-review`:** nenhuma vulnerabilidade com confiança alta. Conferidos: escape do HTML do e-mail, `replyTo` validado pelo zod, JSON-LD, script inline do GA4 (ID validado por regex), `localStorage` do consentimento, URLs de mídia, caminho do OG e ausência de chaves no repositório. O achado do escape do JSON-LD veio da revisão de código, não da de segurança, e já foi corrigido.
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

Depois da simplificação foram repetidos: lint, build, os testes de consentimento/eventos/formulário, os testes de teclado e o Lighthouse (home e contato: 100/100/100/100). O JS estático ficou em 1,1 MB.

## 9. Como rodar

```bash
pnpm install
pnpm dev            # desenvolvimento
pnpm build && pnpm start
```

Variáveis em `.env.example`: `RESEND_API_KEY`, `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `NEXT_PUBLIC_GA_MEASUREMENT_ID` (todas opcionais para rodar localmente; sem a primeira, o formulário não envia e-mail).
