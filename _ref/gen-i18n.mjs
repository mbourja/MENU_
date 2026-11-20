// Generates src/i18n.js from the original project's i18n.ts (verbatim copy of
// langLabels + translations), then adds our own jobs.* interface keys.
import fs from "node:fs";

const src = fs.readFileSync("C:/Users/mbour/AppData/Local/Temp/opencode/hdreal/Hdreal-main/src/app/lib/i18n.ts", "utf8");

const labelsStart = src.indexOf("export const langLabels");
const labelsBlock = src.slice(src.indexOf("{", labelsStart), src.indexOf("};", labelsStart) + 2); // { ... };
const translationsStart = src.indexOf("const translations");
const translationsBlock = src.slice(src.indexOf("{", translationsStart), src.indexOf("};", translationsStart) + 2); // { ... };

// sanity: block must end where translations object ends
if (translationsBlock.length < 1000) throw new Error("translation block too small: " + translationsBlock.length);

const header = `import { useState, useEffect, createContext, useContext } from "react";

export const LANGS = ["en", "nl", "de", "fr", "es", "it", "pt", "tr"];

export const langLabels = ` + labelsBlock + `

// Verbatim from the original project's i18n.ts
const translations = ` + translationsBlock + `

// Our own additions (jobs section is new in this build)
Object.assign(translations, {
  "jobs.eyebrow": {
    en: "Vacancies", nl: "Vacatures", de: "Stellenangebote", fr: "Offres d'emploi",
    es: "Vacantes", it: "Posizioni aperte", pt: "Vagas", tr: "İş fırsatları",
  },
  "jobs.title": {
    en: "Work at Happy Days.", nl: "Werken bij Happy Days.", de: "Arbeiten bei Happy Days.",
    fr: "Travailler chez Happy Days.", es: "Trabaja en Happy Days.",
    it: "Lavora da Happy Days.", pt: "Trabalhe na Happy Days.", tr: "Happy Days'te çalışın.",
  },
  "jobs.text": {
    en: "We're looking for new colleagues for our shop on the Amsteldijk.",
    nl: "We zoeken nieuwe collega's voor onze shop aan de Amsteldijk.",
    de: "Wir suchen neue Kollegen für unseren Laden an der Amsteldijk.",
    fr: "Nous cherchons de nouveaux collègues pour notre boutique sur l'Amsteldijk.",
    es: "Buscamos nuevos compañeros para nuestra tienda en el Amsteldijk.",
    it: "Cerchiamo nuovi colleghi per il nostro negozio in Amsteldijk.",
    pt: "Procuramos novos colegas para a nossa loja na Amsteldijk.",
    tr: "Amsteldijk'teki dükkânımız için yeni ekip arkadaşları arıyoruz.",
  },
  "jobs.none.title": {
    en: "No open vacancies right now.",
    nl: "Geen openstaande vacatures op dit moment.",
    de: "Derzeit keine offenen Stellen.",
    fr: "Aucune offre d'emploi en ce moment.",
    es: "No hay vacantes abiertas en este momento.",
    it: "Nessuna posizione aperta al momento.",
    pt: "Nenhuma vaga aberta neste momento.",
    tr: "Şu anda açık pozisyon yok.",
  },
  "jobs.none.text": {
    en: "Come by the shop with your details, or ask for the manager.",
    nl: "Kom langs in de winkel met je gegevens, of vraag naar de manager.",
    de: "Komm mit deinen Unterlagen im Laden vorbei oder frag nach dem Manager.",
    fr: "Passe à la boutique avec tes informations, ou demande le responsable.",
    es: "Pásate por la tienda con tus datos, o pregunta por el gerente.",
    it: "Passa al negozio con i tuoi dati, o chiedi del manager.",
    pt: "Passa na loja com os teus dados, ou pergunta pelo gerente.",
    tr: "Bilgilerinle dükkâna uğra veya müdürden isteyin.",
  },
  "merch.size": {
    en: "Size", nl: "Maat", de: "Größe", fr: "Taille",
    es: "Talla", it: "Taglia", pt: "Tamanho", tr: "Beden",
  },
  "merch.color": {
    en: "Color", nl: "Kleur", de: "Farbe", fr: "Couleur",
    es: "Color", it: "Colore", pt: "Cor", tr: "Renk",
  },
});

export function t(key, lang) {
  return translations[key]?.[lang] ?? translations[key]?.["en"] ?? key;
}

// Language context — passage from the original i18n.ts
export const LangContext = createContext({ lang: "en", setLang: () => {}, t: (key) => key });

export function useLang() {
  return useContext(LangContext);
}

function detectLang() {
  try {
    const saved = localStorage.getItem("happy_days_lang");
    if (saved && LANGS.includes(saved)) return saved;
  } catch {}
  const browserLang = (navigator.language || "").toLowerCase();
  for (const l of LANGS) if (browserLang.startsWith(l)) return l;
  return "en";
}

export function useLangState() {
  const [lang, setLangRaw] = useState(detectLang);

  useEffect(() => {
    try { localStorage.setItem("happy_days_lang", lang); } catch {}
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l) => setLangRaw(l);

  return { lang, setLang, t: (key) => t(key, lang) };
}

export default { LANGS, langLabels, t, LangContext, useLang, useLangState };
`;

fs.writeFileSync("C:/Users/mbour/Desktop/HAPPY-DAYS-WEBSITE/Hapy-main/src/i18n.js", header, "utf8");
console.log("written, translations block:", translationsBlock.length, "chars; keys:", (translationsBlock.match(/"[a-z][^"]+":\s*\{/g) || []).length);
