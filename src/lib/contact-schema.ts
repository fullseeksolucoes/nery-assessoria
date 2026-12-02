import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome").max(100, "Nome muito longo"),
  email: z.email("Email inválido").max(254, "Email muito longo"),
  company: z
    .string()
    .trim()
    .min(2, "Informe o nome da empresa")
    .max(120, "Nome da empresa muito longo"),
  phone: z
    .string()
    .trim()
    .min(8, "Informe um telefone válido")
    .max(30, "Telefone muito longo"),
  message: z.string().trim().max(2000, "Mensagem muito longa").optional(),
  honeypot: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
