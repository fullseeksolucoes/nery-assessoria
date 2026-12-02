# Cloudinary: mídia do cliente

Integração pronta atrás do `<Media>`. Nada foi criado em nenhuma conta, e nenhuma chave está no repositório.

## O que o cliente precisa fazer (passo que exige conta)

1. Criar a conta no Cloudinary (plano gratuito basta para começar). **Isso é com o cliente; eu não crio contas.**
2. Anotar o **cloud name** (aparece no painel e em toda URL pública `res.cloudinary.com/<cloud name>/...`).
3. Enviar o cloud name para quem mantém o site. Ele é público, não é segredo. **Não envie API key nem API secret**: a entrega de mídia não precisa deles.
4. Fazer o upload dos arquivos numa pasta por tipo, por exemplo:
   - `nery/trabalhos/<cliente>-<assunto>` (vídeos e posts verticais, 9:16)
   - `nery/equipe/<nome-do-arquivo>`
   - `nery/espaco/<nome-do-arquivo>`

## O que configurar no site

- Variável `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` na Vercel (Production e Preview) e no `.env` local. O modelo está em `.env.example`.
- Em `src/content/media.ts`, trocar o placeholder pelo item real:

```ts
{
  id: "work-1",
  kind: "video",            // ou "image"
  aspect: "9/16",
  cloudinary: { publicId: "nery/trabalhos/agropet-reel-1" },
  alt: "Descrição real da cena",
  credit: "Nery Assessoria",
  authorization: { by: "AgroPet", date: "2026-12-10", scope: "rosto-e-logo" },
  showsFaces: true,
  showsLogos: true,
  placeholder: "Reel vertical de um cliente",
}
```

Sem `alt`, `credit` e `authorization` (e sem a variável de ambiente), o item continua como placeholder.

## Como as URLs são geradas (`src/lib/cloudinary.ts`)

| Tipo | Transformação | Meta |
|---|---|---|
| Foto | `f_auto,q_auto,c_fill,g_auto,ar_<proporção>,w_320/480/720/960` com `srcset` | até ~200 KB (AVIF/WebP) |
| Capa de vídeo | frame 0, `f_auto,q_auto:eco,c_fill,ar_9:16,w_480` | até ~100 KB |
| Vídeo | `f_auto,q_auto:eco,vc_auto,ac_none,c_limit,w_720` (sem áudio) | só carrega quando visível |

O `<Media>` mantém `preload="none"`, `muted`, `playsInline`, só define o `src` do vídeo quando o quadro fica visível e pausa ao sair.

## Orçamento para medir quando o material chegar

- Capa de vídeo até ~100 KB e fotos até ~200 KB.
- Nenhum vídeo baixado antes de ficar visível (conferir na aba Rede: nenhuma requisição de vídeo no carregamento).
- LCP mobile abaixo de 2,5 s (hoje, com placeholders, é 0,9 s).
- Rodar Lighthouse mobile na home e em `/sobre` e comparar com `docs/redesign/antes/BASELINE.md`.

## Não verificado

As URLs seguem a documentação de transformações do Cloudinary, mas ainda **não foram testadas contra uma conta real**. Ao receber o cloud name, conferir uma foto, uma capa e um vídeo no navegador antes de publicar.
