import ContactForm, { type ContactStrings } from "../../../contact-form";
import { siteAr } from "../../../content.ar";

const arContact: ContactStrings = {
  eyebrow: "تواصل",
  h1a: "لنجعل الشيء القادم",
  h1b: "يعمل بشكل جميل",
  backToPortfolio: "عودة إلى البورتفوليو",
  backLink: "→ عودة إلى الموقع",
  labelEmail: "البريد",
  labelWhatsapp: "واتساب",
  labelBasedIn: "المقر",
  labelElsewhere: "في مكان آخر",
  f1: "اسمك",
  f2: "بريدك الإلكتروني",
  f3: "ما الموضوع",
  f4: "الرسالة",
  phName: "محمد أحمد",
  phEmail: "name@company.com",
  phMessage: "ما الذي تبنيه، وأين يصعب؟",
  errName: "أخبرني من أنت.",
  errEmail: "أحتاج بريدًا صحيحًا للرد عليه.",
  errMessage: "جملة أو جملتان تكفيان.",
  topics: ["منتج جديد", "إعادة تصميم أو بناء", "مساندة فريق Angular", "وظيفة بدوام كامل", "شيء آخر"],
  submit: "أرسل الرسالة",
  sentNote: "سيفتح تطبيق البريد لديك والرسالة جاهزة. إن لم يفتح، اكتب إلى {email}.",
  idleNote: "سيفتح هذا تطبيق البريد لديك والرسالة مكتوبة. لا شيء يُخزَّن على هذا الموقع.",
  themeGroup: "المظهر",
  themeLabel: "المظهر",
  themeLight: "فاتح",
  themeDark: "داكن",
  credit: "الموسيقى:",
  creditLicensed: "برخصة",
};

export default function ContactArPage() {
  return (
    <ContactForm
      copy={siteAr.closing}
      t={arContact}
      homeHref="/ar/"
      altHref="/contact/"
      altLabel="English"
      altShort="EN"
      altLang="en"
    />
  );
}
