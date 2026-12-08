import Portfolio from "../../portfolio";
import { siteAr } from "../../content.ar";

const arLabels = {
  backToTop: "أحمد بدر شعبان، عودة إلى أعلى الصفحة",
  nav: "التنقل الرئيسي",
  contact: "تواصل مع أحمد",
  gallery: "معرض أعمال مختارة. استخدم سهمي اليسار واليمين، أو السحب، أو أزرار الأسهم.",
  prev: "المشروع السابق",
  next: "المشروع التالي",
  parts: "الأجزاء التي لا تظهر في صورة",
  linkedinTpl: "{place} على LinkedIn، يُفتح في تبويب جديد",
  contactShort: "تواصل",
};

export default function HomeAr() {
  return (
    <Portfolio
      copy={siteAr}
      labels={arLabels}
      contactHref="/contact"
      altHref="/"
      altLabel="English"
      altShort="EN"
      altLang="en"
    />
  );
}
