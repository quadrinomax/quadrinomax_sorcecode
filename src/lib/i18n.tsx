import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type LanguageCode = "en" | "es" | "ar";

export const supportedLanguages: { code: LanguageCode; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "es", label: "ES" },
  { code: "ar", label: "AR" },
];

const defaultLanguage: LanguageCode = "en";

export const translations: Record<LanguageCode, Record<string, string>> = {
  en: {
    "nav.solutions": "Solutions",
    "nav.industries": "Industries",
    "nav.expertise": "Expertise",
    "nav.training": "Training",
    "nav.insights": "Insights",
    "nav.company": "Company",
    "nav.startProject": "Start a Project",
    "nav.language": "Language",
    "nav.languageHint": "English is currently available.",
    "hero.kicker": "QuadrinoMAX / Research · Innovate · Secure",
    "hero.title": "Technology that moves research into impact.",
    "hero.copy":
      "We bring cybersecurity, digital forensics, artificial intelligence, research, and technology consultancy together to solve complex real-world challenges.",
    "hero.explore": "Explore Solutions",
    "hero.scroll": "Scroll to explore",
    "about.company": "Company",
    "about.title": "Building Trust Through Technology, Research, and Innovation",
    "about.copy1":
      "QuadrinoMAX is a technology-driven organization focused on law enforcement technologies, cybersecurity, research and development, and strategic consultancy. We combine technical expertise, scientific research, and practical problem-solving to address complex security challenges for law enforcement agencies, government institutions, enterprises, and research organizations.",
    "about.copy2":
      "We bridge technological innovation and real-world application through advanced technology development and evaluation, evidence-informed methodologies, and tailored consultancy. We are committed to responsible innovation, professional integrity, and the ethical application of technology.",
    "about.mission": "Our Mission",
    "about.vision": "Our Vision",
    "about.guides": "What guides us",
    "about.principles": "Six principles. One responsible approach.",
    "about.leadership": "Leadership",
    "about.people": "The people guiding our work",
    "about.cta": "Start a conversation",
    "about.ctaTitle": "What can we work on together?",
    "about.ctaCopy": "Share your technology, research, training, or security requirements with our team.",
    "about.button": "Start a project",
    "footer.contact": "Contact QuadrinoMAX",
    "footer.explore": "Explore",
    "footer.company": "Company",
    "footer.solutions": "Solutions",
    "footer.industries": "Industries",
    "footer.expertise": "Expertise",
    "footer.training": "Training & Development",
    "footer.insights": "Insights",
    "footer.about": "About QuadrinoMAX",
    "footer.how": "How we work",
    "footer.questions": "Common questions",
    "footer.startProject": "Start a project",
  },
  es: {
    "nav.solutions": "Soluciones",
    "nav.industries": "Industrias",
    "nav.expertise": "Experiencia",
    "nav.training": "Capacitación",
    "nav.insights": "Perspectivas",
    "nav.company": "Empresa",
    "nav.startProject": "Comenzar un proyecto",
    "nav.language": "Idioma",
    "nav.languageHint": "Actualmente está disponible el español.",
    "hero.kicker": "QuadrinoMAX / Investigación · Innovación · Seguridad",
    "hero.title": "Tecnología que convierte la investigación en impacto.",
    "hero.copy":
      "Integramos ciberseguridad, forense digital, inteligencia artificial, investigación y consultoría tecnológica para resolver desafíos reales y complejos.",
    "hero.explore": "Explorar soluciones",
    "hero.scroll": "Desplázate para explorar",
    "about.company": "Empresa",
    "about.title": "Generando confianza mediante tecnología, investigación e innovación",
    "about.copy1":
      "QuadrinoMAX es una organización orientada a la tecnología, enfocada en tecnologías para la seguridad, ciberseguridad, investigación y desarrollo, y consultoría estratégica. Combinamos experiencia técnica, investigación científica y resolución práctica de problemas para abordar desafíos complejos de seguridad.",
    "about.copy2":
      "Conectamos innovación tecnológica con aplicación real a través del desarrollo avanzado, la evaluación, metodologías basadas en evidencia y consultoría personalizada. Estamos comprometidos con la innovación responsable, la integridad profesional y la aplicación ética de la tecnología.",
    "about.mission": "Nuestra misión",
    "about.vision": "Nuestra visión",
    "about.guides": "Lo que nos guía",
    "about.principles": "Seis principios. Un enfoque responsable.",
    "about.leadership": "Liderazgo",
    "about.people": "Las personas que guían nuestro trabajo",
    "about.cta": "Iniciar una conversación",
    "about.ctaTitle": "¿En qué podemos trabajar juntos?",
    "about.ctaCopy": "Comparte tus requisitos de tecnología, investigación, capacitación o seguridad con nuestro equipo.",
    "about.button": "Iniciar proyecto",
    "footer.contact": "Contacta con QuadrinoMAX",
    "footer.explore": "Explorar",
    "footer.company": "Empresa",
    "footer.solutions": "Soluciones",
    "footer.industries": "Industrias",
    "footer.expertise": "Experiencia",
    "footer.training": "Formación y desarrollo",
    "footer.insights": "Perspectivas",
    "footer.about": "Sobre QuadrinoMAX",
    "footer.how": "Cómo trabajamos",
    "footer.questions": "Preguntas frecuentes",
    "footer.startProject": "Iniciar proyecto",
  },
  ar: {
    "nav.solutions": "الحلول",
    "nav.industries": "القطاعات",
    "nav.expertise": "الخبرات",
    "nav.training": "التدريب",
    "nav.insights": "الرؤى",
    "nav.company": "الشركة",
    "nav.startProject": "ابدأ مشروعًا",
    "nav.language": "اللغة",
    "nav.languageHint": "اللغة العربية متاحة حاليًا.",
    "hero.kicker": "QuadrinoMAX / البحث · الابتكار · الأمان",
    "hero.title": "تكنولوجيا تحول البحث إلى تأثير حقيقي.",
    "hero.copy":
      "نجمع بين الأمن السيبراني والتحقيقات الرقمية والذكاء الاصطناعي والبحث والاستشارات التقنية لحل التحديات المعقدة في العالم الحقيقي.",
    "hero.explore": "استكشاف الحلول",
    "hero.scroll": "مرر لاستكشاف المزيد",
    "about.company": "الشركة",
    "about.title": "بناء الثقة من خلال التكنولوجيا والبحث والابتكار",
    "about.copy1":
      "QuadrinoMAX هي منظمة تكنولوجية تركز على تقنيات إنفاذ القانون والأمن السيبراني والبحث والتطوير والاستشارات الاستراتيجية. ندمج الخبرة التقنية والبحث العلمي وحل المشكلات العملية لمعالجة تحديات الأمان المعقدة.",
    "about.copy2":
      "نربط بين الابتكار التكنولوجي والتطبيق الواقعي من خلال التطوير المتقدم والتقييم والمنهجيات القائمة على الأدلة والاستشارات المخصصة. نحن ملتزمون بالابتكار المسؤول والنزاهة المهنية والتطبيق الأخلاقي للتكنولوجيا.",
    "about.mission": "مهمتنا",
    "about.vision": "رؤيتنا",
    "about.guides": "ما الذي يوجهنا",
    "about.principles": "ستة مبادئ. نهج مسؤول واحد.",
    "about.leadership": "القيادة",
    "about.people": "الناس الذين يوجهون عملنا",
    "about.cta": "ابدأ محادثة",
    "about.ctaTitle": "ماذا يمكننا أن نعمل معًا؟",
    "about.ctaCopy": "شارك متطلباتك التقنية أو البحثية أو التدريبية أو الأمنية مع فريقنا.",
    "about.button": "ابدأ مشروعًا",
    "footer.contact": "تواصل مع QuadrinoMAX",
    "footer.explore": "استكشاف",
    "footer.company": "الشركة",
    "footer.solutions": "الحلول",
    "footer.industries": "القطاعات",
    "footer.expertise": "الخبرات",
    "footer.training": "التدريب والتطوير",
    "footer.insights": "الرؤى",
    "footer.about": "حول QuadrinoMAX",
    "footer.how": "كيف نعمل",
    "footer.questions": "الأسئلة الشائعة",
    "footer.startProject": "ابدأ مشروعًا",
  },
};

export function getInitialLanguage(): LanguageCode {
  const preferred = globalThis.localStorage?.getItem("quadrinomax-language");
  if (preferred === "en" || preferred === "es" || preferred === "ar") {
    return preferred;
  }

  const browserLanguage = globalThis.navigator?.language?.toLowerCase();
  if (browserLanguage?.startsWith("es")) return "es";
  if (browserLanguage?.startsWith("ar")) return "ar";

  return defaultLanguage;
}

const LanguageContext = createContext<{
  language: LanguageCode;
  setLanguage: (value: LanguageCode) => void;
  t: (key: string) => string;
}>({
  language: defaultLanguage,
  setLanguage: () => undefined,
  t: (key: string) => translations[defaultLanguage][key] ?? key,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(defaultLanguage);

  useEffect(() => {
    const initialLanguage = getInitialLanguage();
    setLanguageState(initialLanguage);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    globalThis.localStorage?.setItem("quadrinomax-language", language);
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage: (value: LanguageCode) => setLanguageState(value),
      t: (key: string) => translations[language][key] ?? translations[defaultLanguage][key] ?? key,
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
