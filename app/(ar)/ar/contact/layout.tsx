import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "تواصل مع أحمد بدر شعبان — مهندس أنجلر ومطوّر واجهات أمامية",
  description:
    "ابدأ مشروعًا مع أحمد بدر شعبان، مهندس برمجة ومطوّر ويب في القاهرة يعمل بـ Angular. احكِ له عن المنتج، والبيانات التي يحملها، والوقت المتاح.",
  alternates: {
    canonical: "/ar/contact/",
    languages: { en: "/contact/", ar: "/ar/contact/", "x-default": "/contact/" },
  },
};

export default function ContactArLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
