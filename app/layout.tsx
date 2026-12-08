import type { Metadata } from "next";
import { site } from "./content";
import "./globals.css";
import { AudioProvider } from "./sound";

export const metadata: Metadata = {
  metadataBase: new URL("https://ahmedbadrshaban.github.io"),
  title: site.meta.title,
  description: site.meta.description,
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/favicon.svg?v=1", type: "image/svg+xml" }],
  },
};

/* Ties the page to a person, so a name search resolves to this site and the
   right identity. Facts mirror app/content.ts; keep them in step. */
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ahmed Badr Shaaban",
  alternateName: "Ahmed Badr",
  jobTitle: "Frontend Engineer",
  description: site.meta.description,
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AudioProvider>{children}</AudioProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />

        {/* portfolio chat: the Worker holds the key, the browser never sees it */}
        <link rel="stylesheet" href="/chat-widget.css" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.AHMED_CHAT_CONFIG={endpoint:"https://ahmed-portfolio-chat.ahmedbadr417.workers.dev/chat"};`,
          }}
        />
        <script src="/chat-widget.js" defer />
      </body>
    </html>
  );
}
