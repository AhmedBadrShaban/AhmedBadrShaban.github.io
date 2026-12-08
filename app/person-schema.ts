// One Person entity for the site, carrying the name in both scripts so a search
// for «أحمد بدر» and for "Ahmed Badr" resolve to the same entity.
export function personSchema(description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ahmed Badr Shaaban",
    alternateName: ["Ahmed Badr", "أحمد بدر شعبان", "أحمد بدر", "احمد بدر"],
    jobTitle: "Frontend Engineer",
    description,
    url: "https://ahmedbadrshaban.github.io/",
    image: "https://ahmedbadrshaban.github.io/portrait.webp",
    address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
    worksFor: { "@type": "Organization", name: "Flagship Fintech" },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Cairo University" },
      { "@type": "EducationalOrganization", name: "National Telecommunication Institute" },
    ],
    knowsAbout: [
      "Angular",
      "TypeScript",
      "RxJS",
      "NgRx",
      "Angular SSR",
      "WCAG accessibility",
      "Tailwind CSS",
      "REST APIs",
      "WebSockets",
    ],
    sameAs: [
      "https://github.com/AhmedBadrShaban",
      "https://www.linkedin.com/in/ahmedbshaban",
    ],
  };
}
