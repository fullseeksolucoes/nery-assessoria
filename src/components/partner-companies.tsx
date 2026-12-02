import Container from "./container";

const companies = [
  { name: "AgroPet", instagram: "https://www.instagram.com/agropetsabara/" },
  {
    name: "Espaço Kids",
    instagram: "https://www.instagram.com/centropedagogico_espacokids/",
  },
  {
    name: "Executive Assessoria Contábil",
    instagram: "https://www.instagram.com/contabilidadeexecutive/",
  },
  // { name: "FullSeek", instagram: "https://www.instagram.com/full.seek/" },
  {
    name: "Mix Tropical",
    instagram: "https://www.instagram.com/mixtropicall/",
  },
  { name: "Nery Barber", instagram: "https://www.instagram.com/nery.barber/" },
  { name: "Vclean", instagram: "https://www.instagram.com/vcleanloja/" },
];

/** Lista estática de empresas atendidas (sem marquee). Logos só com autorização. */
export default function PartnerCompanies() {
  return (
    <section
      className="border-b border-line py-10"
      id="partner-companies"
      aria-labelledby="partners-heading"
    >
      <Container className="flex flex-col gap-4 md:flex-row md:items-baseline md:gap-10">
        <h2
          id="partners-heading"
          className="shrink-0 text-base font-semibold text-ink-soft"
        >
          Empresas que confiam em nós
        </h2>
        <ul className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3">
          {companies.map((company) => (
            <li key={company.name}>
              <a
                draggable={false}
                href={company.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram da ${company.name}`}
                className="rounded-sm text-lg font-bold text-ink underline-offset-4 transition-colors hover:text-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                {company.name}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
