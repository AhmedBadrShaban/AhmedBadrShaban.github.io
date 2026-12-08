import type { Metadata } from "next";
import { siteAr } from "../content.ar";
import "../globals.css";
import "../ar-rtl.css";
import { AudioProvider } from "../sound";
import { personSchema } from "../person-schema";

export const metadata: Metadata = {
  metadataBase: new URL("https://ahmedbadrshaban.github.io"),
  title: siteAr.meta.title,
  description: siteAr.meta.description,
  alternates: {
    canonical: "/ar/",
    languages: { en: "/", ar: "/ar/", "x-default": "/" },
  },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    url: "/ar/",
    siteName: "Ahmed Badr Shaaban",
    title: siteAr.meta.title,
    description: siteAr.meta.description,
  },
  icons: {
    icon: [{ url: "/favicon.svg?v=1", type: "image/svg+xml" }],
  },
};

export default function ArLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <AudioProvider>{children}</AudioProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema(siteAr.meta.description)) }}
        />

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
