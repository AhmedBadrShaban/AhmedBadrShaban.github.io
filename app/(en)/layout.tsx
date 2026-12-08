import type { Metadata } from "next";
import { site } from "../content";
import "../globals.css";
import { AudioProvider } from "../sound";
import { personSchema } from "../person-schema";

export const metadata: Metadata = {
  metadataBase: new URL("https://ahmedbadrshaban.github.io"),
  title: site.meta.title,
  description: site.meta.description,
  alternates: {
    canonical: "/",
    languages: { en: "/", ar: "/ar/", "x-default": "/" },
  },
  icons: {
    icon: [{ url: "/favicon.svg?v=1", type: "image/svg+xml" }],
  },
};

/* The Person entity lives in app/person-schema.ts so both languages emit the same one. */
const schema = personSchema(site.meta.description);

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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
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
