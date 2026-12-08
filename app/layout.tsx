import type { Metadata } from "next";
import { site } from "./content";
import "./globals.css";
import { AudioProvider } from "./sound";

export const metadata: Metadata = {
  title: site.meta.title,
  description: site.meta.description,
  icons: {
    icon: [{ url: "/favicon.svg?v=1", type: "image/svg+xml" }],
  },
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
