# Como testar o envio real de e-mail (deploy de preview)

O formulário de contato (`POST /api/contact`) envia o e-mail pelo [Resend](https://resend.com). Os testes automatizados da branch **interceptaram** a API, então o envio real ainda **não foi testado**. Este roteiro faz isso num deploy de preview, sem colocar nenhuma chave no repositório.

## Antes de começar

1. **Domínio verificado no Resend.** O remetente fixo é `Nery Assessoria <naoresponder@neryassessoria.com.br>`, então `neryassessoria.com.br` precisa estar verificado (registros SPF e DKIM publicados no DNS) em *Resend → Domains*. Sem isso, o Resend recusa o envio.
2. **Chave de API do Resend** com permissão de envio. Crie uma chave **só para teste**, se possível, para poder apagar depois.
3. **Destinatário:** o e-mail vai sempre para `contato@neryassessoria.com.br`. Combine com o cliente quem vai conferir essa caixa durante o teste.

## Configurar a chave (sem tocar no repositório)

Na Vercel, no painel do projeto: *Settings → Environment Variables*:

- Nome: `RESEND_API_KEY`
- Valor: a chave
- Ambientes: **Preview** (apenas). Não marque Production até concluir o teste.

Ou pela CLI (o valor é digitado no prompt, não aparece no histórico):

```bash
vercel env add RESEND_API_KEY preview
```

Depois, faça um deploy de preview da branch `redesign` (um push da branch gera o preview). **Variáveis de ambiente só valem para deploys feitos depois de criadas.**

Observações:

- Previews podem estar protegidos por login da Vercel (*Deployment Protection*). Abra a URL de preview com a conta que tem acesso.
- No preview, `VERCEL_ENV=preview`, então os placeholders continuam visíveis (é o esperado).
- Sem `RESEND_API_KEY`, a rota responde 500 `Erro ao enviar mensagem` e registra "RESEND_API_KEY ausente" no log. O build não quebra.

## Roteiro de testes

Abra `/contato` no preview e faça, nesta ordem:

| # | O que fazer | Resultado esperado |
|---|---|---|
| 1 | Enviar o formulário **vazio** | Foco no primeiro campo; erros nos campos; nenhum e-mail enviado. |
| 2 | Preencher tudo, **sem marcar** a Política de Privacidade, e enviar | Erro no checkbox; nenhum e-mail enviado. |
| 3 | Preencher tudo com dados de teste (ex.: nome "Teste QA", e-mail seu, empresa "Teste") e enviar | Vai para `/obrigado`. **Chega 1 e-mail** em `contato@neryassessoria.com.br`, com os 4 campos corretos. |
| 4 | No e-mail recebido, clicar em **Responder** | O destinatário da resposta é o e-mail informado no formulário (`replyTo`). |
| 5 | Enviar de novo com `<b>negrito</b><script>alert(1)</script>` no campo **Mensagem** | O e-mail mostra o texto **literal**, sem negrito e sem executar nada (escape de HTML). |
| 6 | Enviar com uma mensagem de mais de 2000 caracteres | Erro de validação (mensagem muito longa); nenhum e-mail. |
| 7 | Enviar o formulário **6 vezes em menos de 10 minutos** (do mesmo IP) | A 6ª tentativa mostra "Muitas tentativas. Aguarde alguns minutos e tente de novo." |
| 8 | Conferir *Resend → Emails (Logs)* | Os envios dos testes 3 e 5 aparecem como *Delivered*. Se algum aparecer *Bounced* ou o envio falhar, o erro vem do domínio/chave. |

Teste do erro de envio (opcional): troque temporariamente a chave por uma inválida no ambiente de Preview e refaça um deploy. O formulário deve mostrar "Erro ao enviar mensagem" (`role="alert"`) e **não** ir para `/obrigado`.

## Teste local (opcional)

Crie `.env.local` (já ignorado pelo Git; nunca versione) com:

```
RESEND_API_KEY=...sua chave de teste...
```

Rode `pnpm dev`, abra `http://localhost:3000/contato`. **Atenção:** isso envia e-mail de verdade para o destinatário fixo.

## Depois do teste

1. Apague a chave de teste no Resend (ou mantenha só a de produção).
2. Para ir ao ar, crie `RESEND_API_KEY` também no ambiente **Production** da Vercel.
3. Lembre: o rate limit é em memória e por instância (ver risco no `RELATORIO.md`).

## O que NÃO fazer

- Não colocar a chave em arquivos versionados, em capturas de tela ou em mensagens de commit.
- Não compartilhar a chave pelo chat; use o painel da Vercel.
