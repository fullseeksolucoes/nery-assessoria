import Section from "../section";

const beliefs = [
  {
    term: "Missão",
    text: "Ajudar empresas a crescerem no Instagram com estratégia, consistência e responsabilidade, eliminando improvisos e transformando o perfil em uma ferramenta real de crescimento.",
  },
  {
    term: "Visão",
    text: "Ser reconhecida como uma assessoria que entrega resultado de verdade, com estratégia, consistência e um trabalho próximo de cada cliente.",
  },
  {
    term: "Valores",
    text: "Compromisso com o cliente, transparência no processo, qualidade em cada entrega e foco total em resultado.",
  },
];

export default function Beliefs() {
  return (
    <Section tone="white" id="crencas" labelledBy="beliefs-heading">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <h2
          id="beliefs-heading"
          className="font-manrope text-title font-extrabold text-ink lg:col-span-4"
        >
          No que acreditamos
        </h2>
        <dl className="lg:col-span-8">
          {beliefs.map((b) => (
            <div
              key={b.term}
              className="grid gap-2 border-t border-line py-6 first:border-t-0 first:pt-0 md:grid-cols-12 md:gap-8"
            >
              <dt className="font-manrope text-xl font-bold text-ink md:col-span-3">
                {b.term}
              </dt>
              <dd className="text-lg text-ink-soft md:col-span-9">{b.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
