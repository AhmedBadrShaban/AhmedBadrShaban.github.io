import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Ahmed Badr Shaaban — Frontend Engineer, Angular",
  description:
    "Start a project with Ahmed Badr Shaaban, a frontend engineer in Cairo working in Angular. Tell him about the product, the data it carries and the timeline.",
  alternates: {
    canonical: "/contact/",
    languages: { en: "/contact/", ar: "/ar/contact/", "x-default": "/contact/" },
  },
};

export default function ContactLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
