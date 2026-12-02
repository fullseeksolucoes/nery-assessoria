import Section from "./section";

interface PageHeroProps {
  title: string;
  lead: string;
  children?: React.ReactNode;
}

/** Abertura das páginas internas: seção escura, texto à esquerda, um único h1. */
export default function PageHero({ title, lead, children }: PageHeroProps) {
  return (
    <Section tone="deep" size="md" labelledBy="page-heading" reveal={false}>
      <h1
        id="page-heading"
        className="max-w-3xl font-manrope text-display font-extrabold"
      >
        {title}
      </h1>
      <p className="enter mt-6 max-w-2xl text-lg text-paper/85 md:text-xl">
        {lead}
      </p>
      {children && (
        <div className="enter mt-8" style={{ "--enter-i": 1 } as React.CSSProperties}>
          {children}
        </div>
      )}
    </Section>
  );
}
