import { NextResponse } from "next/server";
import { Resend } from "resend";
import { ZodError } from "zod";
import { contactSchema } from "@/lib/contact-schema";
import { escapeHtml } from "@/lib/escape-html";
import { isRateLimited } from "@/lib/rate-limit";


const MAX_BODY_BYTES = 10_000;

function field(label: string, value: string) {
  return `
    <tr>
      <td style="padding:8px 0; color:#666666; font-size:14px;">
        <strong>${label}:</strong><br />
        ${escapeHtml(value)}
      </td>
    </tr>`;
}

export async function POST(req: Request) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { success: false, message: "Muitas tentativas. Tente novamente em alguns minutos." },
        { status: 429 },
      );
    }

    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json(
        { success: false, message: "Requisição muito grande" },
        { status: 413 },
      );
    }

    const body: unknown = JSON.parse(raw);
    if (typeof body !== "object" || body === null || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: "Dados inválidos" },
        { status: 400 },
      );
    }

    if ((body as { honeypot?: unknown }).honeypot) {
      return NextResponse.json({ success: true });
    }

    const data = contactSchema.parse(body);

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("RESEND_API_KEY ausente: e-mail não enviado");
      return NextResponse.json(
        { success: false, message: "Erro ao enviar mensagem" },
        { status: 500 },
      );
    }
    const resend = new Resend(apiKey);

    const { error: sendError } = await resend.emails.send({
      from: "Nery Assessoria <naoresponder@neryassessoria.com.br>",
      to: ["contato@neryassessoria.com.br"],
      replyTo: data.email,
      subject: "Novo contato pelo site - Nery Assessoria",
      html: `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Novo contato - Nery Assessoria</title>
</head>
<body style="margin:0; padding:0; background-color:#f4f4f6; font-family: Arial, Helvetica, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f6; padding:40px 0;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; background-color:#ffffff; border-radius:12px; overflow:hidden;">
          <tr>
            <td style="background-color:#4718AD; padding:24px 32px;">
              <h1 style="margin:0; font-size:20px; color:#ffffff;">Novo contato pelo site</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <p style="margin:0 0 16px; color:#333333; font-size:15px;">
                Você recebeu um novo contato através do site da <strong>Nery Assessoria Marketing</strong>.
              </p>
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:24px;">
                ${field("Nome", data.name)}
                ${field("Email", data.email)}
                ${field("Empresa", data.company)}
                ${field("Telefone", data.phone)}
                ${
                  data.message
                    ? `
                <tr>
                  <td style="padding:16px 0 8px; color:#666666; font-size:14px;"><strong>Mensagem:</strong></td>
                </tr>
                <tr>
                  <td style="padding:12px 16px; background-color:#f7f7f9; border-radius:8px; color:#444444; font-size:14px; line-height:1.6; white-space:pre-wrap;">${escapeHtml(data.message)}</td>
                </tr>`
                    : ""
                }
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 32px; background-color:#f7f7f9; text-align:center;">
              <p style="margin:0; font-size:12px; color:#999999;">
                Nery Assessoria Marketing<br />
                Gestão completa do Instagram com foco em resultado
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
    });

    // O SDK do Resend devolve { error } em vez de lançar exceção: sem checar,
    // um domínio/chave inválido perderia o lead em silêncio.
    if (sendError) {
      console.error("Resend recusou o envio:", sendError.name, sendError.message);
      return NextResponse.json(
        { success: false, message: "Erro ao enviar mensagem" },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error("Erro no envio de contato:", error);
    if (error instanceof ZodError || error instanceof SyntaxError) {
      return NextResponse.json(
        { success: false, message: "Dados inválidos" },
        { status: 400 },
      );
    }
    return NextResponse.json(
      { success: false, message: "Erro ao enviar mensagem" },
      { status: 500 },
    );
  }
}
