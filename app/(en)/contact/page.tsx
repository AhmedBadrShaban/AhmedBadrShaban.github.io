import ContactForm, { enContact } from "../../contact-form";
import { site } from "../../content";

export default function ContactPage() {
  return (
    <ContactForm
      copy={site.closing}
      t={enContact}
      homeHref="/"
      altHref="/ar/contact/"
      altLabel="العربية"
      altShort="ع"
      altLang="ar"
    />
  );
}
