export type Testimonial = {
  photo: string;
  /** A foto só aparece se o autor autorizou o uso da imagem. */
  photoAuthorized: boolean;
  entreprise: string;
  testimonial: string;
  name: string;
  job: string;
};

export const testimonials: Testimonial[] = [
  {
    photo: "/testimonials/nery-barber/samuel.webp",
    photoAuthorized: false,
    entreprise: "Nery Barber",
    testimonial:
      "Desde que a Nery Assessoria entrou com a gente, tudo ficou mais claro e profissional. O marketing deixou de ser só postagem e passou a ser estratégia. Dá pra ver o cuidado, a dedicação e o quanto eles realmente se importam com o crescimento da barbearia e dos colaboradores.",
    name: "Samuel Pedro",
    job: "Barbeiro Profissional",
  },
  {
    photo: "/testimonials/nery-barber/igor.webp",
    photoAuthorized: false,
    entreprise: "Nery Barber",
    testimonial:
      "Nery Assessoria vai muito além do que só marketing, ela cuida da nossa imagem como se fosse para si próprio, deixando cada vez mais profissional e de alto padrão. Deu para ver o resultado já no primeiro mês de Nery Assessoria, o rosto da Nery Barber mudou e foi para um nível muito acima.",
    name: "Igor Augusto",
    job: "Barbeiro Profissional",
  },
];
