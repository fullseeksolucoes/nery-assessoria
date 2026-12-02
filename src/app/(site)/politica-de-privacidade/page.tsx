import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Entenda como coletamos, usamos e protegemos seus dados ao utilizar o site da Nery Assessoria.",
  alternates: { canonical: "/politica-de-privacidade" },
  openGraph: {
    type: "website",
    url: "/politica-de-privacidade",
    title: "Política de Privacidade | Nery Assessoria Marketing",
    description: "Entenda como coletamos, usamos e protegemos seus dados ao utilizar o site da Nery Assessoria.",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h1 className="font-manrope font-bold text-3xl md:text-4xl text-accent mb-8">
        Política de Privacidade
      </h1>

      <div className="space-y-6 text-gray-600 leading-relaxed">
        <p>
          A Nery Assessoria Marketing respeita a sua privacidade e está
          comprometida com a proteção dos dados pessoais de seus usuários. Esta
          Política de Privacidade explica como coletamos, utilizamos e
          protegemos suas informações ao acessar nosso site.
        </p>

        <h2 className="font-bold text-xl text-primary">
          1. Coleta de informações
        </h2>
        <p>
          Coletamos informações fornecidas diretamente por você, como nome,
          e-mail, telefone e outros dados enviados por meio de formulários,
          WhatsApp ou agendamentos.
        </p>
        <p>
          Também podemos coletar informações automaticamente, como endereço IP,
          tipo de navegador, páginas acessadas e tempo de navegação, por meio de
          cookies e ferramentas de análise.
        </p>

        <h2 className="font-bold text-xl text-primary">
          2. Uso das informações
        </h2>
        <p>
          Utilizamos as informações coletadas para entrar em contato, responder
          solicitações, apresentar nossos serviços, melhorar a experiência de
          navegação e cumprir obrigações legais.
        </p>

        <h2 className="font-bold text-xl text-primary">
          3. Compartilhamento de dados
        </h2>
        <p>
          A Nery Assessoria Marketing não vende, aluga ou compartilha seus dados
          pessoais com terceiros, exceto quando exigido por lei ou com
          autorização do usuário.
        </p>

        <h2 className="font-bold text-xl text-primary">
          4. Armazenamento e segurança
        </h2>
        <p>
          Adotamos medidas técnicas e organizacionais para proteger seus dados
          contra acesso não autorizado, perda ou uso indevido.
        </p>

        <h2 className="font-bold text-xl text-primary">5. Cookies</h2>
        <p>
          Utilizamos cookies para melhorar a navegação e entender como os
          usuários interagem com o site.
        </p>

        <h2 className="font-bold text-xl text-primary">
          6. Direitos do usuário
        </h2>
        <p>
          Você pode solicitar a atualização, correção ou exclusão de seus dados
          pessoais a qualquer momento.
        </p>

        <h2 className="font-bold text-xl text-primary">7. Contato</h2>
        <p>
          Em caso de dúvidas sobre esta Política de Privacidade, entre em
          contato pelo e-mail <strong>contato@neryassessoria.com.br</strong>.
        </p>
      </div>
    </div>
  );
}
