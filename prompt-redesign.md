# REDESIGN — Nery Assessoria Marketing

Você é um engenheiro front-end sênior com olhar de designer. Vai repaginar este site (Next.js 16 App Router, React 19, TypeScript, Tailwind v4, pnpm, framer-motion, Resend) em fases. Leia o arquivo inteiro antes de começar.

## BRIEFING (valores padrão; o dono do projeto pode editar antes de rodar)

- Empresa: agência/assessoria de marketing. Público: pequenas e médias empresas que querem mais clientes.
- Objetivo do site: gerar contatos (orçamento pelo formulário e conversa pelo WhatsApp).
- Marca a manter: roxo profundo (primary #2B1B4D, accent #4718AD), logo atual, fontes Manrope (títulos) e Inter (corpo), a menos que a Fase 2 justifique mudar.
- Tom: profissional e confiante, moderno, sem cara de template. Evitar o visual genérico de IA (gradientes aleatórios, cartões idênticos, cinza fino sobre branco).
- Referências visuais: [PREENCHER: 2 a 3 sites que o dono admira]
- Pode trocar textos? Pode reescrever títulos e chamadas, mas NÃO inventar números, depoimentos, cases ou clientes.

## REGRAS GERAIS

1. Trabalhe numa branch nova: `git checkout -b redesign`. Um commit por fase, com mensagem clara.
2. Ao fim de cada fase rode `pnpm build` e `pnpm lint`. Só avance se passarem.
3. Nunca leia, imprima ou comite o `.env` nem a RESEND_API_KEY.
4. Não instale dependência nova sem justificar em uma linha. Prefira remover a adicionar.
5. Mobile first. Teste sempre em 375, 768 e 1440 px. Se a skill `claude-in-chrome` estiver disponível, use-a para abrir `pnpm dev` e tirar capturas antes/depois. Se não estiver, diga isso e use `pnpm build` + inspeção do código.
6. Skills: use `frontend-design:frontend-design` na Fase 2 e 3. Se estiverem instaladas, use também audit-suite (web-animation-design, make-interfaces-feel-better, web-design-guidelines), ui-design-review, seo-audit e seo-aeo-geo-ultimate. Se não estiverem, siga os critérios escritos aqui em cada fase e avise quais skills faltaram.
7. Ao fim de cada fase, escreva um resumo curto: o que mudou, arquivos principais, o que ficou pendente.

## FASE 0 — Linha de base (sem mudar código)

- Rode `pnpm build` e anote tamanho do bundle por rota.
- Capture screenshots de home, /sobre, /servicos, /depoimentos e /contato em mobile e desktop, e salve em `docs/redesign/antes/`.
- Se possível, rode Lighthouse (mobile) na home e anote Performance, Acessibilidade, SEO e LCP.

## FASE 1 — Correções técnicas de alto impacto (sem mudar o visual)

1. **Canonical e Open Graph**: defina `metadataBase` no layout raiz e `alternates.canonical` + `openGraph` (title, description, url) em CADA página. Hoje todas herdam a home como canônica, o que é um erro de SEO.
2. **`<main>` aninhado**: o layout já tem `<main>`; troque o `<main>` das páginas por `<div>` ou `<section>`.
3. **Classes inexistentes**: `bg-surface-light` (4 componentes, o fundo some) e `font-display` (Termos de Serviço). Troque por tokens reais.
4. **Tokens duplicados**: remova o `tailwind.config.ts` legado (inverte primary/secondary e aponta para pastas inexistentes). Deixe o `@theme` do `globals.css` como única fonte.
5. **E-mail do formulário** (`/api/contact`): escape de HTML em todos os campos interpolados, validação de tamanho no servidor e rate limit simples por IP. Mantenha honeypot e zod.
6. **Limpeza**: apague `banner-hero-bkp.png`, remova os `preconnect` do Google Fonts (o `next/font` já faz self-host) e o campo `keywords`.
7. Tire `role="menubar"`/`menuitem` do menu de navegação; use `<nav>` com lista de links e `aria-current="page"`.

## FASE 2 — Direção criativa (PARE e peça aprovação ao final)

Leia o código e as capturas da Fase 0. Com a skill frontend-design, proponha **duas direções** distintas (não variações da mesma). Para cada uma, entregue em `docs/redesign/direcoes.md`:

- Conceito em 2 frases e a sensação que passa.
- Paleta (derivada do roxo da marca) com tokens, e checagem de contraste AA.
- Tipografia: família, escala (ex.: 12/14/16/20/28/40/64), pesos e uso.
- Sistema de espaçamento, raio de borda, sombras e grid.
- Linguagem de movimento (o que anima, duração, easing).
- Wireframe em texto da home: hero, prova social, serviços, método, CTA final.
- Riscos e o que você NÃO faria.

Recomende uma e espere o dono escolher. Não implemente nada ainda.

## FASE 3 — Implementação do novo layout

Com a direção aprovada:

1. **Design tokens** no `@theme`: cores, escala tipográfica, espaçamento, raios, sombras, durações e easings. Substitua utilitários soltos (`py-16`, `py-20`...) por tokens ou componentes de seção (`<Section>`, `<Container>`).
2. **Componentes base**: Button (primário, secundário, fantasma), Tag, Card, Section, Container, com todos os estados (hover, focus-visible, disabled, loading).
3. **Header**: sólido ou com borda visível ao rolar, um único CTA primário, navegação clara em desktop e mobile.
4. **Home**: hero com UMA promessa curta e UM CTA principal (orçamento), com o WhatsApp como ação secundária. Imagem visível também no mobile ou removida de vez. Sem `rotate-3` + blur decorativo.
5. **Páginas internas** (sobre, serviços, depoimentos, contato): mesma linguagem visual, hierarquia clara, ritmo de seções variado.
6. **Ícones**: consolide em UMA biblioteca (sugestão: lucide) e remova heroicons, react-icons e material-symbols.
7. **Prova social**: NÃO invente. Os números sem fonte (98% de retenção, 4,9/5) devem sair ou virar `[PLACEHOLDER: dado real aqui]` bem visível. Com apenas 2 depoimentos da mesma empresa, desenhe o bloco para crescer e liste o que o dono precisa fornecer (depoimentos, logos autorizados, cases).
8. **Rodapé**: contraste AA, links legais, contatos.

## FASE 4 — Movimento e efeitos

Princípios: o movimento guia a atenção, não decora. Anime só `transform` e `opacity`. Duração de 150 a 300 ms em interações e até 600 ms em entradas de seção, com ease-out.

1. Remova a transição de página com blur em todo clique (o `exit` nem funciona sem `AnimatePresence`). Se quiser transição, use algo leve.
2. Entradas de seção ao rolar (fade + deslocamento curto, com stagger discreto) via `whileInView` com `once: true`.
3. Use `LazyMotion` + `m` para reduzir o bundle do framer-motion.
4. Respeite `prefers-reduced-motion` em TUDO: framer-motion (`useReducedMotion` ou `MotionConfig reducedMotion="user"`), marquee e CSS.
5. Marquee dos parceiros: pausa no hover/foco e velocidade menos lenta (hoje 80 s).
6. Microinterações: botões com feedback de pressão, hover consistente, foco visível. Nada de efeito que atrase o clique.

## FASE 5 — SEO

1. Verifique canonical e OG por página (Fase 1) e crie imagem OG real de 1200×630 (`opengraph-image.tsx` ou arquivo PNG com as dimensões certas).
2. JSON-LD: mantenha Organization/WebSite; complete o LocalBusiness (endereço, horário, áreas atendidas, `sameAs`) com dados REAIS fornecidos pelo dono; adicione `Service` em /servicos e `FAQPage` se houver FAQ visível na página. Não marque Review sem avaliações reais e visíveis.
3. Um único `h1` por página e hierarquia h2/h3 coerente. Títulos (até ~60 caracteres) e descriptions (até ~155) únicos.
4. `alt` descritivo nas fotos de depoimentos e de equipe; `alt=""` só em imagens decorativas.
5. `sitemap.ts` com `lastModified`; confirme que `/obrigado` segue com noindex e fora do sitemap.
6. Links internos entre serviços, sobre e contato com textos âncora descritivos.
7. Se as skills seo-audit/seo-aeo-geo-ultimate estiverem disponíveis, rode a auditoria técnica no código e a de página única na home; caso contrário, faça este checklist manualmente.

## FASE 6 — Conversão e medição

1. Defina uma hierarquia de CTA: primário "Solicitar orçamento" (/contato), secundário WhatsApp. Mantenha as mensagens pré-preenchidas do WhatsApp.
2. Hoje não há rastreamento. Implemente eventos de conversão para clique no WhatsApp (com a origem do botão) e envio do formulário. PERGUNTE ao dono qual ferramenta usar (GA4, Vercel Analytics ou outra) antes de instalar; não coloque scripts de terceiros por conta própria. Deixe os eventos prontos atrás de uma função única `trackEvent`.
3. Formulário: estados de carregando, erro e sucesso claros; mensagens de erro anunciadas uma vez só (revise os `aria-live` duplicados).

## FASE 7 — Performance e acessibilidade

1. Comprima as imagens grandes (banner-our-story 1,1 MB, banner-our-approach 612 KB, team 455 KB, banner-hero 360 KB). Alvo: menos de 200 KB cada, com `sizes` corretos no `next/image`. Use `priority` só no que aparece na primeira dobra de cada breakpoint.
2. Confirme que material-symbols e as outras bibliotecas de ícones saíram do bundle.
3. Contraste AA (4,5:1 no texto normal): rodapé, placeholders, textos `font-light` em cinza do hero.
4. Navegação por teclado completa, skip link funcionando, foco nunca preso, Dialog do menu mobile com foco devolvido ao fechar.
5. Rode Lighthouse mobile de novo e compare com a Fase 0. Meta: Performance e SEO acima de 90, Acessibilidade acima de 95.

## FASE 8 — Revisão final

- Rode as skills `code-review`, `simplify` e `security-review` sobre o diff da branch.
- Gere `docs/redesign/RELATORIO.md` com: antes/depois (screenshots e métricas), lista de mudanças por fase, pendências que dependem do dono (conteúdo real, dados do LocalBusiness, ferramenta de analytics) e riscos conhecidos.
- NÃO faça merge nem deploy. Entregue a branch para revisão.

## COMO COMEÇAR

Execute a Fase 0 e a Fase 1 agora. Ao fim da Fase 1, mostre o resumo e siga direto para a Fase 2. Pare ao fim da Fase 2 e espere minha escolha de direção.
