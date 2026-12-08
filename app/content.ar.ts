// Arabic copy. Written for Arabic readers, not translated line by line from the English.
import type { SiteCopy } from "./content";

export const siteAr: SiteCopy = {
  meta: {
    title: "أحمد بدر شعبان — مهندس أنجلر ومطوّر واجهات أمامية",
    description:
      "أحمد بدر شعبان، مهندس برمجة ومطوّر ويب في القاهرة، يبني بـ Angular منتجات تحمل بيانات حقيقية: التجارة والتداول والفوترة والامتثال.",
  },
  nav: [
    { label: "أعمال مختارة", href: "#work" },
    { label: "الخبرة", href: "#experience" },
    { label: "المهارات", href: "#skills" },
  ],
  navCta: { label: "ابدأ مشروعًا", href: "#contact" },
  hero: {
    eyebrow: "مهندس واجهات أمامية · Angular · القاهرة، مصر",
    lines: ["مهندس أنجلر", "يبني مساحات", "رقمية أفضل"],
    sub: "أنا أحمد بدر شعبان، مطوّر برمجيات ومهندس ويب في القاهرة. أبني واجهات Angular لمنتجات تحمل بيانات حقيقية: التجارة، التداول، الفوترة، والامتثال. بناء واضح، حركة صادقة، ولا شيء زائد للزينة.",
    note: "أبني واجهات Angular لمنتجات تحمل بيانات حقيقية: التجارة، التداول، الفوترة، والامتثال.",
    primary: { label: "شاهد الأعمال", href: "#work" },
    secondary: { label: "تحميل السيرة الذاتية", href: "/Ahmed_Badr_Shaaban.pdf" },
    focus: { label: "التركيز", lines: ["واجهات واضحة", "للمنتجات المعقّدة"] },
    arc: "وضوح في التصميم · دقة في التنفيذ · وضوح في التصميم · دقة في التنفيذ ·",
  },
  cover: {
    eyebrow: "مهندس واجهات أمامية، في صفحة واحدة",
    title: ["وضوح في التصميم.", "دقة في التنفيذ."],
    columns: [
      { n: "01", title: "الفهم", text: "المنتج والبيانات والقيود أولًا. ما الذي تحمله الواجهة، ومن يقرؤها تحت ضغط." },
      { n: "02", title: "التشكيل", text: "بنية وتسلسل وحركة تجعل الخطوة التالية واضحة، والطريق الممل أقصر." },
      { n: "03", title: "التسليم", text: "مكوّنات متاحة للجميع، مسارات مختبَرة، وأداء مقيس. تعمل على الهاتف، في القطار، وعلى اتصال ضعيف." },
    ],
  },
  approach: {
    eyebrow: "أحمد بدر / المنهج",
    lines: ["الشاشة الجميلة", "هي البداية.", "أما الواجهة التي تصمد", "أمام البيانات الحقيقية", "فهي العمل."],
    foot: "معظم الصور تعرض الحالة الفارغة. الشغل الحقيقي هو الصف رقم مئة، والطلب الذي فشل، ومسار لوحة المفاتيح، وهيكل التحميل.",
  },
  philosophy: {
    eyebrow: "كيف أعمل",
    title: ["أبعد من", "الانطباع الأول."],
    steps: [
      { title: "الفهم", text: "أرسم المسارات والبيانات والحالات الطرفية قبل أن يوجد أي مكوّن. الشاشات آخر ما أصممه." },
      { title: "الهندسة", text: "بنية Angular يستطيع الفريق توسيعها: خدمات مُعرّفة الأنواع، حالة متوقّعة، حدود للتحميل، واختبارات حيث تستحق." },
      { title: "البناء", text: "مكوّنات متاحة للجميع بحالات حقيقية. حركة تشرح التغيير لا تزيّنه." },
      { title: "القياس", text: "مؤشرات الويب الأساسية وGA4 والمسارات التي يكملها الناس فعلًا. ثم أعود لأجعل البطيء سريعًا." },
    ],
  },
  work: {
    eyebrow: "أعمال مختارة",
    title: "العمل على أرض الواقع",
    aside: "أعمال لجهات أخرى وبناء مستقل. الواجهات هنا أُعيد تركيبها كدراسات مفاهيمية.",
    projects: [
      {
        art: "art-a",
        kind: "عمل احترافي",
        when: "2025 — الآن",
        title: "متجر إلكتروني وواجهات تداول",
        text: "واجهات Angular في الإنتاج لمتجر وتداول، بأسعار حية عبر WebSockets وSSE، مبنية لمن يراقب الأرقام وهي تتحرك.",
        tags: ["Angular", "TypeScript", "WebSockets", "SSE"],
      },
      {
        art: "art-b",
        kind: "عمل احترافي",
        when: "الفوترة",
        title: "لوحات فوترة للمؤسسات",
        text: "لوحات لـ Overseas Gas وKahraba: معلومات فوترة كثيفة تتحول إلى شيء يستطيع مشغّل غير تقني قراءته والثقة به.",
        tags: ["Angular", "REST APIs", "Responsive UI"],
      },
      {
        art: "art-c",
        kind: "عمل احترافي",
        when: "الامتثال",
        title: "أنظمة KYC والامتثال",
        text: "مسارات التحقق من الهوية والامتثال، مبنية على مكوّنات متاحة للجميع وحالة نموذج متوقّعة من أول حقل إلى آخره.",
        tags: ["Angular", "TypeScript", "Accessibility"],
      },
      {
        art: "art-d",
        kind: "عمل حر",
        when: "من البداية للنهاية",
        title: "تطبيق ويب لعيادة تجميل",
        text: "صُمم وبُني ونُشر بشكل مستقل: المواعيد والخدمات والصفحات التي تحوّل بحثًا إلى حجز.",
        tags: ["Angular", "TypeScript", "REST APIs"],
      },
    ],
  },
  statement: {
    eyebrow: "ما أبنيه فعلًا",
    text: "معظم البورتفوليوات تعرض شاشات. أنا أبني الأجزاء التي لا تظهر في صورة: الحالة، التحميل، الأخطاء، الحالات الفارغة، مسارات لوحة المفاتيح، والصف رقم تسعة وتسعين.",
  },
  experience: {
    eyebrow: "الطريق حتى الآن",
    title: ["الخبرة", "والتعليم"],
    rows: [
      {
        date: "يناير 2025 — الآن",
        title: "مطوّر واجهات أمامية (Angular)",
        text: "واجهات Angular في الإنتاج للتجارة الإلكترونية والتداول والفوترة والامتثال المالي. تكاملات REST وWebSocket وSSE؛ SSR وتحليلات ومكوّنات متاحة وتعاون في CI/CD.",
        place: "Flagship Fintech",
        href: "https://www.linkedin.com/company/flagship-fintech",
      },
      {
        date: "يوليو 2022 — سبتمبر 2022",
        title: "متدرّب مطوّر Angular",
        text: "وحدات Angular وTypeScript متجاوبة ومتاحة، داخل فريق يعمل بالـ Agile.",
        place: "Link Development",
        href: "https://www.linkedin.com/company/link-development",
      },
      {
        date: "مارس 2023 — يوليو 2023",
        title: "دبلومة تصميم الويب",
        text: "برنامج مكثّف من 120 ساعة، بنتيجة 90%.",
        place: "Digital Egypt Youth Program · NTI",
        href: "https://www.linkedin.com/school/national-telecommunication-institute",
      },
      {
        date: "سبتمبر 2019 — مايو 2023",
        title: "بكالوريوس علوم الحاسب",
        text: "كلية الحاسبات والذكاء الاصطناعي. تقدير جيد جدًا.",
        place: "Cairo University",
        href: "",
      },
    ],
  },
  skills: {
    eyebrow: "صندوق الأدوات",
    title: ["مهارات", "لها غرض"],
    items: [
      { title: "هندسة الواجهات", text: "Angular · TypeScript · JavaScript ES6+ · RxJS · NgRx · Angular SSR" },
      { title: "صناعة الواجهة", text: "HTML5 · CSS3 · Sass · Tailwind CSS · Zard UI · تصميم متجاوب" },
      { title: "التكامل والجودة", text: "REST APIs · WebSockets · SSE · Node.js · Jasmine · إتاحة WCAG" },
      { title: "السيو والتحليلات", text: "Technical SEO · Core Web Vitals · GA4 · Google Tag Manager" },
    ],
  },
  facts: {
    eyebrow: "مبني حول ما تحتاجه",
    items: [
      { label: "مجالات المنتج", value: "4", count: 4, text: "تجارة، تداول، فوترة، امتثال" },
      { label: "سنوات البناء", value: "3+", count: 3, text: "من التدريب إلى أنظمة الإنتاج" },
      { label: "هدف الإتاحة", value: "AA", text: "WCAG هو الحد الأدنى، لا رفاهية" },
      { label: "المقر", value: "القاهرة", text: "أعمل مع فرق في مناطق زمنية مختلفة" },
    ],
  },
  closing: {
    eyebrow: "عندك فكرة؟",
    title: ["لنجعل الشيء القادم", "يعمل بشكل جميل"],
    email: "ahmedbadrr417@gmail.com",
    whatsapp: "https://wa.me/201100486283",
    phone: "+201100486283",
    phoneLabel: "+20 110 048 6283",
    github: "https://github.com/AhmedBadrShaban",
    linkedin: "https://www.linkedin.com/in/ahmedbshaban",
    location: "القاهرة، مصر",
    role: "مهندس واجهات أمامية · Angular",
    name: "أحمد بدر",
  },
};
