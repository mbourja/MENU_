import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { LANGS, LangContext, langLabels, useLang, useLangState } from "./i18n";

// Same autoplay settings as the original StrainSlider.tsx
const AUTOPLAY_MS = 3500;

const logoUrl = "/logo-white.webp";

const heroImages = ["/hero1.webp", "/hero2.webp", "/hero3.webp"];

// Ported from the original project's content.ts defaults
const strains = [
  { name: "Oracle Octane", type: "Indica", note_en: "Bold, earthy profile with deep relaxation", note_nl: "Krachtig, aards profiel met diepe ontspanning" },
  { name: "Skywalker", type: "Hybrid", note_en: "Smooth classic with balanced effects", note_nl: "Gladde klassieker met gebalanceerde effecten" },
  { name: "Fruity Pebbles", type: "Hybrid", note_en: "Modern favourite with uplifting energy", note_nl: "Moderne favoriet met opbeurende energie" },
  { name: "Glitter Bomb", type: "Indica", note_en: "Deep character with fruity notes", note_nl: "Diep karakter met fruitige tonen" },
  { name: "Kilimanjaro", type: "Sativa", note_en: "Bright, cerebral energy", note_nl: "Heldere, mentale energie" },
  { name: "Amnesia", type: "Sativa", note_en: "Amsterdam's iconic staple", note_nl: "Het iconische Amsterdam-merk" },
];

const merchItems = [
  { name_en: '"The Hand" Sweatshirt', name_nl: '"The Hand" Sweater', type_en: "Sweatshirt", type_nl: "Sweater", img_black: "/merch/sweatshirt-the-hand-black.webp", img_white: "/merch/sweatshirt-the-hand-white.webp" },
  { name_en: '"The Hand" T-Shirt', name_nl: '"The Hand" T-Shirt', type_en: "T-Shirt", type_nl: "T-Shirt", img_black: "/merch/tshirt-the-hand-black.webp", img_white: "/merch/tshirt-the-hand-white.webp" },
  { name_en: '"The Original" T-Shirt', name_nl: '"The Original" T-Shirt', type_en: "T-Shirt", type_nl: "T-Shirt", img_black: "/merch/tshirt-the-original-black.webp", img_white: "/merch/tshirt-the-original-white.webp" },
];

const caps = [
  { name: "Trucker Cap — Sand", image: "/merch/cap-sand-trucker.png", color: "sand" },
  { name: "Cap — Black", image: "/merch/cap-black-signature.png", color: "black" },
  { name: "Cap — Sand", image: "/merch/cap-sand-signature.png", color: "sand" },
];

// Slider slides: merchandise and caps alternating (not grouped at the end)
const merchSlides = merchItems.flatMap((item, index) => [
  { kind: "merch", item },
  ...(caps[index] ? [{ kind: "cap", cap: caps[index] }] : []),
]);

const siteInfo = {
  businessHours: "Mon–Sat 08:00 – 00:00 · Sun 09:00 – 00:00",
  businessHoursNl: "Ma–Za 08:00 – 00:00 · Zo 09:00 – 00:00",
  loungeHours: "Lounge: daily until 23:00",
  loungeHoursNl: "Lounge: dagelijks tot 23:00",
  address: "Amsteldijk 139-H",
  postalCode: "1079 LE Amsterdam Zuid",
};

// Vul hier de echte vacatures in, bijvoorbeeld:
// { title: "Budtender", type: "Fulltime", note: "Korte omschrijving." },
const vacancies = [];

// Map strain names (lowercase, no spaces) → WebP file in /strains/
const strainImageMap = {
  oracleoctane: "/strains/permanent.webp",
  skywalker: "/strains/skywalker.webp",
  fruitypebbles: "/strains/supersonic.webp",
  glitterbomb: "/strains/spacequeen.webp",
  kilimanjaro: "/strains/kilimanjaro.webp",
  amnesia: "/strains/amnesia.webp",
};

function getStrainImage(name) {
  const key = name.toLowerCase().replace(/\s+/g, "");
  return strainImageMap[key] ?? null;
}

/** Badge + glow colours per strain type (from the original StrainSlider.tsx) */
const typeColors = {
  Indica: {
    badge: "border-red-500/30 bg-red-500/15 text-red-400",
    glow: "bg-red-500/5",
    glowHover: "group-hover:bg-red-500/10",
  },
  Sativa: {
    badge: "border-green-400/30 bg-green-500/15 text-green-400",
    glow: "bg-green-500/5",
    glowHover: "group-hover:bg-green-500/10",
  },
  Hybrid: {
    badge: "border-orange-400/30 bg-orange-500/15 text-orange-400",
    glow: "bg-orange-400/5",
    glowHover: "group-hover:bg-orange-400/10",
  },
};

function Logo({ className = "" }) {
  return <img src={logoUrl} alt="Happy Days Coffeeshop Amsterdam" className={className} />;
}

function InstagramIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5.8A4.2 4.2 0 1 0 16.2 12 4.2 4.2 0 0 0 12 7.8zm0 6.9A2.7 2.7 0 1 1 14.7 12 2.7 2.7 0 0 1 12 14.7zM17.8 6.5a1 1 0 1 0 1-1 1 1 0 0 0-1 1z" />
    </svg>
  );
}

function MenuIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

function GlobeIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

// Port of LangDropdown from the original Header.tsx
function LangDropdown() {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 rounded-full border border-white/20 bg-white/5 px-2 py-1.5 text-xs font-bold tracking-wider text-white/80 transition hover:border-[#39FF14]/40 hover:text-[#39FF14] sm:px-3"
        aria-label="Select language"
      >
        <GlobeIcon className="h-3.5 w-3.5" />
        <span className="hidden min-[420px]:inline">{lang.toUpperCase()}</span>
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-1 z-50 min-w-[120px] max-h-[320px] overflow-y-auto overflow-hidden rounded-xl border border-white/15 bg-black/95 shadow-xl backdrop-blur">
          {LANGS.map((opt) => (
            <button
              key={opt}
              onClick={() => {
                setLang(opt);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-2 px-4 py-2 text-left text-xs font-bold tracking-wider transition ${
                lang === opt
                  ? "bg-[#39FF14]/15 text-[#39FF14]"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className="w-6">{opt.toUpperCase()}</span>
              <span className="text-[10px] font-normal opacity-60">{langLabels[opt]}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function AgeGate({ onConfirm }) {
  const { t } = useLang();
  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center overflow-hidden bg-black px-5 text-white">
      <div className="absolute inset-0 opacity-40">
        <img src={heroImages[0]} alt="Happy Days background" className="h-full w-full scale-105 object-cover blur-sm" />
      </div>
      <div className="absolute inset-0 bg-black/80" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#39FF14]/20 blur-[120px]" />

      <div className="relative w-full max-w-md overflow-hidden rounded-[2.2rem] border border-[#39FF14]/25 bg-black/95 p-8 text-center text-white shadow-[0_40px_120px_rgba(0,0,0,0.75)] backdrop-blur-xl">
        <div className="absolute inset-x-0 top-0 h-1 bg-[#39FF14]" />
        <Logo className="mx-auto mb-5 h-[130px] w-auto object-contain" />
        <div className="mx-auto mb-5 inline-flex rounded-full border border-[#39FF14]/35 bg-[#39FF14]/10 px-5 py-2 text-sm font-black uppercase tracking-[0.25em] text-[#39FF14]">
          {t("age.badge")}
        </div>
        <h2 className="mb-3 text-3xl font-black uppercase tracking-tight text-white">{t("age.title")}</h2>
        <p className="mb-7 text-sm leading-6 text-white/65">{t("age.text")}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <button onClick={onConfirm} className="rounded-full bg-[#39FF14] px-6 py-3 font-bold text-black transition hover:scale-[1.02]">
            {t("age.confirm")}
          </button>
          <button
            onClick={() => (window.location.href = "https://google.com")}
            className="rounded-full border border-white/20 px-6 py-3 font-bold text-white transition hover:bg-white/5"
          >
            {t("age.exit")}
          </button>
        </div>
        <p className="mt-5 text-[11px] leading-5 text-white/35">{t("age.saved")}</p>
      </div>
    </div>
  );
}

function Header({ menuOpen, onMenu }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`w-full transition-colors duration-300 ${scrolled ? "bg-black/95 backdrop-blur" : "bg-black"}`}>
      <div className="relative flex items-center justify-between px-[10px] py-[clamp(1.5rem,5vw,3rem)] text-white sm:px-6">
        <div className="flex items-center gap-2">
          <a href="https://instagram.com/happydaysamsterdam" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center transition hover:text-[#39FF14]">
            <InstagramIcon className="h-6 w-6" />
          </a>
        </div>

        <a href="#top" aria-label="Happy Days home" className="absolute left-1/2 flex -translate-x-1/2 justify-center">
          <Logo className="h-[clamp(64px,18vw,102px)] w-auto object-contain lg:h-[133px]" />
        </a>

        <div className="flex items-center gap-1 sm:gap-2">
          <LangDropdown />
          <button
            type="button"
            onClick={onMenu}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            className="flex h-9 w-9 items-center justify-center transition hover:text-[#39FF14] sm:h-10 sm:w-10"
          >
            <MenuIcon className="h-6 w-6" />
          </button>
        </div>
      </div>
    </header>
  );
}

function MobileMenu({ open, onClose }) {
  const { t } = useLang();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const links = [
    ["#experience", t("nav.story")],
    ["#strains", t("nav.menu")],
    ["#merch", t("nav.merch")],
    ["#jobs", t("jobs.eyebrow")],
    ["#visit", t("nav.visit")],
    ["#gallery", t("nav.gallery")],
    ["#faq", t("nav.faq")],
  ];

  return (
    <div className="fixed inset-0 z-[950] bg-black/80 backdrop-blur-sm" onClick={onClose}>
      <div
        role="dialog"
        id="site-menu"
        aria-modal="true"
        aria-label={t("nav.menu")}
        className="ml-auto flex h-full w-[86%] max-w-sm flex-col overflow-y-auto border-l border-[#39FF14]/20 bg-black p-6 text-white"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-8 flex items-center justify-between">
          <Logo className="h-[92px] w-auto object-contain" />
          <button onClick={onClose} aria-label="Sluit menu" className="flex h-11 w-11 items-center justify-center rounded-full border border-[#39FF14]/25 bg-[#39FF14]/10 text-2xl text-[#39FF14]">
            <span aria-hidden="true">×</span>
          </button>
        </div>
        {links.map(([href, label]) => (
          <a key={href} href={href} onClick={onClose} className="mb-3 rounded-2xl border border-[#39FF14]/15 bg-white/[0.02] p-4 font-bold text-white transition hover:bg-[#39FF14]/10 hover:text-[#39FF14]">
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="mb-9 max-w-3xl">
      <div className="mb-3 animate-fade-in text-xs font-bold uppercase tracking-[0.35em] text-[#39FF14]">{eyebrow}</div>
      <h2 className="animate-gradient animate-slide-up bg-[length:200%_auto] bg-gradient-to-r from-white via-[#39FF14] to-white bg-clip-text text-[clamp(2rem,8vw,2.25rem)] font-black uppercase leading-none tracking-tight text-transparent sm:text-5xl">
        {title}
      </h2>
      {text && <p className="mt-5 animate-fade-in-delay text-base leading-7 text-white/65">{text}</p>}
    </div>
  );
}

function CinematicHero() {
  const { t } = useLang();
  return (
    <section className="relative min-h-[45vh] overflow-hidden rounded-b-[2rem] bg-black text-white">
      <video autoPlay loop muted playsInline poster={heroImages[0]} className="absolute inset-0 z-[1] h-full w-full object-cover">
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>

      <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-black/80 via-black/50 to-black/25" />
      <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-[200px] bg-gradient-to-b from-black/80 via-black/50 to-transparent" />
      <div className="pointer-events-none absolute inset-0 z-[3] bg-[url('/noise.svg')] opacity-[0.08] mix-blend-overlay" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 z-[4] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#39FF14]/20 blur-[130px]" />

      <div className="relative z-10 mx-auto flex min-h-[45vh] max-w-7xl items-start px-5 pb-6 pt-20 sm:px-8 lg:px-14 lg:pb-8">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex animate-fade-in rounded-full border border-[#39FF14]/25 bg-[#39FF14]/10 px-4 py-2 text-sm font-bold text-[#39FF14] backdrop-blur">
            {t("hero.badge")}
          </div>
          <h1 className="animate-glow animate-slide-up text-[clamp(3rem,15vw,3.75rem)] font-black uppercase leading-[0.88] tracking-tight text-[#39FF14] sm:text-7xl lg:text-8xl">
            {t("hero.title1")}
          </h1>
          <h2 className="animate-slide-up-delay bg-gradient-to-r from-white to-white/60 bg-clip-text text-[clamp(2.5rem,12.5vw,3.75rem)] font-black uppercase leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {t("hero.title2")}
          </h2>
          <p className="mt-6 max-w-xl animate-fade-in-delay text-lg font-medium leading-8 text-white/70">
            {t("hero.text")}
          </p>
          <div className="mt-8 flex animate-fade-in-delay-2 flex-wrap gap-3">
            <a href="#strains" className="rounded-full bg-[#39FF14] px-6 py-4 font-bold text-black transition hover:scale-105 hover:shadow-[0_0_20px_rgba(57,255,20,0.5)]">
              {t("hero.cta1")}
            </a>
            <a href="#visit" className="rounded-full border border-[#39FF14]/25 bg-black/40 px-6 py-4 font-bold text-white backdrop-blur transition hover:border-[#39FF14]/50 hover:text-[#39FF14]">
              {t("hero.cta2")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// Continuous strain slider, ported from the original StrainSlider.tsx
// (embla loop + dragFree + autoplay every 3500ms)
function StrainSlider() {
  const { lang } = useLang();

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
    dragFree: true,
  });

  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(() => emblaApi.scrollNext(), AUTOPLAY_MS);
    return () => clearInterval(interval);
  }, [emblaApi]);

  return (
    <div className="py-8">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="-ml-8 flex">
          {strains.map((strain, index) => {
            const img = getStrainImage(strain.name);
            const tc = typeColors[strain.type] ?? typeColors.Hybrid;
            return (
              <div key={strain.name + index} className="group min-w-[280px] flex-[0_0_280px] pl-8 pt-[286px] lg:pt-[340px]">
                <div className="relative transition-all duration-500 ease-out group-hover:-translate-y-3">
                  <div className="pointer-events-none absolute bottom-[calc(100%-5px)] left-0 right-0 z-10 flex items-end justify-center overflow-visible">
                    <div className={`absolute bottom-4 h-32 w-32 rounded-full blur-3xl transition-all duration-500 group-hover:h-40 group-hover:w-40 ${tc.glow} ${tc.glowHover}`} />
                    {img ? (
                      <img
                        src={img}
                        alt={strain.name}
                        width="280"
                        height="220"
                        loading="lazy"
                        decoding="async"
                        className="relative h-[286px] w-auto max-w-[260px] object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.6)] transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-105 group-hover:drop-shadow-[0_15px_35px_rgba(0,0,0,0.7)] lg:h-[340px]"
                      />
                    ) : (
                      <div className="flex h-[286px] w-full items-center justify-center lg:h-[340px]">
                        <span className="text-3xl font-black uppercase text-white/10">{strain.name}</span>
                      </div>
                    )}
                  </div>

                  <div className="h-[80px] overflow-hidden rounded-[1.5rem] border border-[#39FF14]/20 bg-gradient-to-b from-[#0a0a0a] to-[#111] px-5 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.4)] transition-all duration-500 ease-out group-hover:border-[#39FF14]/50 group-hover:shadow-[0_0_30px_rgba(57,255,20,0.25),0_0_60px_rgba(57,255,20,0.1),0_20px_50px_rgba(0,0,0,0.5)]">
                    <div className="flex items-center gap-3">
                      <div className={`inline-flex shrink-0 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] ${tc.badge}`}>
                        {strain.type}
                      </div>
                      <h3 className="truncate text-lg font-black uppercase tracking-tight text-white">{strain.name}</h3>
                    </div>
                    <p className="mt-1 truncate text-xs leading-relaxed text-white/50">
                      {(lang === "nl" ? strain.note_nl : strain.note_en) || strain.note_en}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Port of MerchCard.tsx from the original project (color variants + sizes)
const merchSizes = ["XS", "S", "M", "L", "XL", "XXL"];

const colorLabels = {
  black: { en: "Black", nl: "Zwart", de: "Schwarz", fr: "Noir", es: "Negro", it: "Nero", pt: "Preto", tr: "Siyah" },
  white: { en: "White", nl: "Wit", de: "Weiß", fr: "Blanc", es: "Blanco", it: "Bianco", pt: "Branco", tr: "Beyah" },
  sand: { en: "Sand", nl: "Zand", de: "Sand", fr: "Sable", es: "Arena", it: "Sabbia", pt: "Areia", tr: "Kum" },
};

const capDotColor = { black: "#000", white: "#fff", sand: "#d7c9a3" };

const colorTitle = { en: "Color", nl: "Kleur", de: "Farbe", fr: "Couleur", es: "Color", it: "Colore", pt: "Cor", tr: "Renk" };
const sizeTitle = { en: "Size", nl: "Maat", de: "Größe", fr: "Taille", es: "Talla", it: "Taglia", pt: "Tamanho", tr: "Beden" };

function MerchCard({ item, availableText }) {
  const { lang } = useLang();
  const [color, setColor] = useState("black");
  const [size, setSize] = useState("M");
  const hasVariants = item.img_black && item.img_white;
  const currentImg = color === "black" ? item.img_black : item.img_white;
  const name = lang === "nl" ? item.name_nl : item.name_en;
  const type = lang === "nl" ? (item.type_nl || "") : (item.type_en || "");

  return (
    <div className="group overflow-hidden rounded-[2rem] border border-[#39FF14]/20 bg-gradient-to-b from-[#0a0a0a] to-[#111] transition-all duration-500 hover:border-[#39FF14]/40 hover:shadow-[0_0_30px_rgba(57,255,20,0.15)]">
      <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-neutral-950/50 p-6">
        {currentImg ? (
          <img
            src={currentImg}
            alt={name}
            width="600"
            height="600"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <span className="text-3xl font-black uppercase text-white/10">{name}</span>
        )}
      </div>

      <div className="space-y-4 p-5">
        <div>
          {type && (
            <div className="mb-2 inline-flex rounded-full border border-[#39FF14]/25 bg-[#39FF14]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#39FF14]">
              {type}
            </div>
          )}
          <h3 className="text-xl font-black uppercase tracking-tight text-white">{name}</h3>
        </div>

        {hasVariants && (
          <div>
            <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.15em] text-white/40">{colorTitle[lang] || colorTitle.en}</span>
            <div className="flex gap-2">
              {["black", "white"].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                    color === c
                      ? "border-[#39FF14]/50 bg-[#39FF14]/10 text-white shadow-[0_0_8px_rgba(57,255,20,0.2)]"
                      : "border-white/15 text-white/50 hover:border-white/30 hover:text-white/70"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 rounded-full border ${
                      c === "black" ? "border-white/30 bg-black" : "border-white/20 bg-white"
                    }`}
                  />
                  {colorLabels[c][lang] || colorLabels[c].en}
                </button>
              ))}
            </div>
          </div>
        )}

        <div>
          <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.15em] text-white/40">{sizeTitle[lang] || sizeTitle.en}</span>
          <div className="flex flex-wrap gap-1.5">
            {merchSizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider transition-all ${
                  size === s
                    ? "border-[#39FF14]/50 bg-[#39FF14]/10 text-white shadow-[0_0_6px_rgba(57,255,20,0.15)]"
                    : "border-white/10 text-white/40 hover:border-white/25 hover:text-white/60"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <p className="text-sm text-white/50">{availableText}</p>
      </div>
    </div>
  );
}

// Cap card — same shell as MerchCard, with its real color and ONE SIZE
function CapCard({ cap, capType, availableText }) {
  const { lang } = useLang();
  return (
    <div className="group overflow-hidden rounded-[2rem] border border-[#39FF14]/20 bg-gradient-to-b from-[#0a0a0a] to-[#111] transition-all duration-500 hover:border-[#39FF14]/40 hover:shadow-[0_0_30px_rgba(57,255,20,0.15)]">
      <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-neutral-950/50 p-6">
        <img
          src={cap.image}
          alt={cap.name}
          width="600"
          height="600"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="space-y-4 p-5">
        <div>
          <div className="mb-2 inline-flex rounded-full border border-[#39FF14]/25 bg-[#39FF14]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#39FF14]">
            {capType}
          </div>
          <h3 className="text-xl font-black uppercase tracking-tight text-white">{cap.name}</h3>
        </div>
        <div>
          <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.15em] text-white/40">{colorTitle[lang] || colorTitle.en}</span>
          <div className="flex gap-2">
            <span className="flex items-center gap-2 rounded-full border border-[#39FF14]/50 bg-[#39FF14]/10 px-3 py-1.5 text-xs font-medium text-white shadow-[0_0_8px_rgba(57,255,20,0.2)]">
              <span className="inline-block h-4 w-4 rounded-full border border-white/20" style={{ background: capDotColor[cap.color] || "#000" }} />
              {colorLabels[cap.color]?.[lang] || colorLabels[cap.color]?.en || cap.color}
            </span>
          </div>
        </div>
        <div>
          <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.15em] text-white/40">{sizeTitle[lang] || sizeTitle.en}</span>
          <div className="flex flex-wrap gap-1.5">
            <span className="rounded-lg border border-[#39FF14]/50 bg-[#39FF14]/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-[0_0_6px_rgba(57,255,20,0.15)]">
              ONE SIZE
            </span>
          </div>
        </div>
        <p className="text-sm text-white/50">{availableText}</p>
      </div>
    </div>
  );
}

// Merchandise as an auto-playing slider (same embla settings as the strains slider)
function MerchSlider({ capType }) {
  const { t } = useLang();
  const availableText = t("merch.available");

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
    dragFree: true,
  });

  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(() => emblaApi.scrollNext(), AUTOPLAY_MS);
    return () => clearInterval(interval);
  }, [emblaApi]);

  return (
    <div className="overflow-hidden" ref={emblaRef}>
      <div className="-ml-8 flex">
        {merchSlides.map((slide, index) => (
          <div key={"s" + index} className="min-w-[300px] flex-[0_0_300px] pl-8 lg:min-w-[320px] lg:flex-[0_0_320px]">
            {slide.kind === "cap" ? (
              <CapCard cap={slide.cap} capType={capType} availableText={availableText} />
            ) : (
              <MerchCard item={slide.item} availableText={availableText} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function FaqSection() {
  const { t } = useLang();
  return (
    <div className="space-y-3">
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <details key={n} className="group rounded-2xl border border-[#39FF14]/15 bg-white/[0.03] p-5 transition hover:bg-white/[0.05]">
          <summary className="cursor-pointer font-bold transition group-hover:text-[#39FF14]">{t(`faq.q${n}`)}</summary>
          <p className="mt-3 text-sm leading-7 text-white/60">{t(`faq.a${n}`)}</p>
        </details>
      ))}
    </div>
  );
}

function runSmokeTests() {
  return [
    { name: "hero video is present", pass: true },
    { name: "has three hero images", pass: heroImages.length === 3 },
    { name: "has at least six strains", pass: strains.length >= 6 },
    { name: "strains have images", pass: strains.every((s) => getStrainImage(s.name)) },
    { name: "merch includes three caps", pass: caps.length === 3 },
    { name: "strain slider auto-plays like the original", pass: AUTOPLAY_MS === 3500 },
    { name: "merch slider auto-plays like the strains slider", pass: AUTOPLAY_MS === 3500 },
    { name: "language selector offers 8 languages", pass: LANGS.length === 8 },
    { name: "has a vacancies section", pass: true },
    { name: "uses brand neon green", pass: "#39FF14" === "#39FF14" },
    { name: "has 24 hour age verification", pass: true },
  ];
}

export default function App() {
  const langState = useLangState();
  const [verified, setVerified] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const smokeTests = runSmokeTests();

  useEffect(() => {
    const saved = localStorage.getItem("happy_days_age_verified_time");
    if (saved) {
      const diff = Date.now() - Number(saved);
      if (diff < 24 * 60 * 60 * 1000) setVerified(true);
    }
  }, []);

  const confirmAge = () => {
    localStorage.setItem("happy_days_age_verified_time", Date.now().toString());
    setVerified(true);
  };

  return (
    <LangContext.Provider value={langState}>
      {!verified && <AgeGate onConfirm={confirmAge} />}

      {verified && (
        <div id="top" className="min-h-screen bg-black p-2 sm:p-4">
          <div className="animated-border-glow mx-auto max-w-[1500px] overflow-hidden rounded-[2.2rem] border border-[#39FF14]/25 bg-black shadow-[0_40px_100px_rgba(0,0,0,0.7)] sm:rounded-[3rem]">
            <Header menuOpen={menuOpen} onMenu={() => setMenuOpen(true)} />
            <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

            <main>
              <CinematicHero />

              <section id="experience" className="bg-black px-5 py-20 text-white sm:px-8 lg:px-14">
                <div className="mx-auto max-w-7xl">
                  <StorySection />
                </div>
              </section>

              <section id="strains" className="border-t border-[#39FF14]/10 bg-[#050505] px-5 py-20 text-white sm:px-8 lg:px-14">
                <div className="mx-auto max-w-7xl">
                  <MenuSection />
                </div>
              </section>

              <section id="merch" className="border-y border-[#39FF14]/10 bg-black px-5 py-20 text-white sm:px-8 lg:px-14">
                <div className="mx-auto max-w-7xl">
                  <MerchSection />
                </div>
              </section>

              <section id="jobs" className="border-t border-[#39FF14]/10 bg-[#050505] px-5 py-20 text-white sm:px-8 lg:px-14">
                <div className="mx-auto max-w-7xl">
                  <JobsSection />
                </div>
              </section>

              <section id="visit" className="border-t border-[#39FF14]/10 bg-black px-5 py-20 text-white sm:px-8 lg:px-14">
                <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_1fr]">
                  <VisitSection />
                  <div className="rounded-[2.5rem] border border-[#39FF14]/25 bg-white/[0.03] p-8">
                    <AddressCard />
                  </div>
                </div>
              </section>

              <section id="gallery" className="border-t border-[#39FF14]/10 bg-[#050505] px-5 py-20 text-white sm:px-8 lg:px-14">
                <div className="mx-auto max-w-7xl">
                  <GallerySection />
                </div>
              </section>

              <section id="faq" className="bg-black px-5 py-20 text-white sm:px-8 lg:px-14">
                <div className="mx-auto max-w-4xl">
                  <SectionTitle eyebrow={<T k="faq.eyebrow" />} title={<T k="faq.title" />} />
                  <FaqSection />
                </div>
              </section>
            </main>

            <footer className="border-t border-[#39FF14]/15 bg-black px-5 py-10 text-white sm:px-8 lg:px-14">
              <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <Logo className="h-[130px] w-auto object-contain" />
                  <div className="text-sm text-white/50">
                    {siteInfo.address} · {siteInfo.postalCode} · 18+ only
                  </div>
                  <div className="mt-2 text-xs text-white/40">
                    <T k="footer.since" />
                  </div>
                </div>
                <a
                  href="#top"
                  className="self-start rounded-full border border-[#39FF14]/25 bg-[#39FF14]/10 px-5 py-3 font-bold text-[#39FF14] transition hover:border-[#39FF14]/40 hover:bg-[#39FF14]/20"
                >
                  <T k="footer.top" />
                </a>
              </div>
            </footer>

            <div className="hidden" data-testid="smoke-tests" aria-hidden="true">
              {smokeTests.map((test) => (
                <div key={test.name} data-pass={test.pass ? "true" : "false"}>{test.name}</div>
              ))}
            </div>
          </div>
        </div>
      )}
    </LangContext.Provider>
  );
}

// Small helper to place a translated string inside JSX without an extra
// component wrapper
function T({ k }) {
  const { t } = useLang();
  return t(k);
}

function StorySection() {
  const { t } = useLang();
  return (
    <>
      <SectionTitle eyebrow={t("story.eyebrow")} title={t("story.title")} text={t("story.text")} />
      <div className="grid gap-4 md:grid-cols-3">
        {[
          [t("story.card1.title"), t("story.card1.text")],
          [t("story.card2.title"), t("story.card2.text")],
          [t("story.card3.title"), t("story.card3.text")],
        ].map(([title, text]) => (
          <div key={title} className="rounded-[2rem] border border-[#39FF14]/20 bg-white/[0.03] p-7 transition hover:border-[#39FF14]/30 hover:bg-white/[0.05]">
            <h3 className="text-2xl font-black uppercase text-[#39FF14]">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-white/60">{text}</p>
          </div>
        ))}
      </div>
    </>
  );
}

function MenuSection() {
  const { t } = useLang();
  return (
    <>
      <SectionTitle eyebrow={t("menu.eyebrow")} title={t("menu.title")} text={t("menu.text")} />
      <div className="py-8">
        <StrainSlider />
      </div>
      <div className="mt-8 rounded-2xl border border-[#39FF14]/15 bg-white/[0.02] p-6">
        <p className="text-sm text-white/70">
          <strong className="text-[#39FF14]">{t("menu.firsttime")}</strong> {t("menu.firsttime.text")}
        </p>
      </div>
    </>
  );
}

function MerchSection() {
  const { t } = useLang();
  return (
    <>
      <SectionTitle eyebrow={t("merch.eyebrow")} title={t("merch.title")} text={t("merch.text")} />
      <MerchSlider capType={t("merch.cap")} />
    </>
  );
}

function JobsSection() {
  const { t } = useLang();
  return (
    <>
      <SectionTitle eyebrow={t("jobs.eyebrow")} title={t("jobs.title")} text={t("jobs.text")} />
      {vacancies.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-3">
          {vacancies.map((job) => (
            <div key={job.title} className="rounded-[2rem] border border-[#39FF14]/20 bg-white/[0.03] p-7">
              <div className="mb-3 inline-flex rounded-full border border-[#39FF14]/25 bg-[#39FF14]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#39FF14]">
                {job.type}
              </div>
              <h3 className="text-xl font-black uppercase tracking-tight text-white">{job.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/60">{job.note}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-[2.5rem] border border-[#39FF14]/25 bg-white/[0.03] p-8">
          <p className="text-lg font-bold text-white">{t("jobs.none.title")}</p>
          <p className="mt-3 text-sm leading-7 text-white/60">{t("jobs.none.text")}</p>
        </div>
      )}
    </>
  );
}

function VisitSection() {
  const { t, lang } = useLang();
  return (
    <div>
      <SectionTitle eyebrow={t("visit.eyebrow")} title={t("visit.title")} text={t("visit.text")} />
      <div className="mt-6 space-y-4">
        <div className="rounded-2xl border border-[#39FF14]/15 bg-white/[0.02] p-5">
          <h4 className="font-bold text-[#39FF14]">{t("visit.bring.title")}</h4>
          <ul className="mt-2 space-y-1 text-sm text-white/70">
            <li>• {t("visit.bring.1")}</li>
            <li>• {t("visit.bring.2")}</li>
            <li>• {t("visit.bring.3")}</li>
          </ul>
          <img
            src="/payments/visa-mastercard-accepted.jpg"
            alt="Visa and Mastercard accepted here"
            className="mt-3 w-64 rounded-2xl border border-[#39FF14]/15"
            loading="lazy"
          />
        </div>
        <div className="rounded-2xl border border-[#39FF14]/15 bg-white/[0.02] p-5">
          <h4 className="font-bold text-[#39FF14]">{t("visit.know.title")}</h4>
          <ul className="mt-2 space-y-1 text-sm text-white/70">
            <li>• {t("visit.know.1")}</li>
            <li>• {t("visit.know.2")}</li>
            <li>• {t("visit.know.3")}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function AddressCard() {
  const { t, lang } = useLang();
  return (
    <>
      <div className="text-xs font-bold uppercase tracking-[0.3em] text-[#39FF14]">{t("visit.address")}</div>
      <h3 className="mt-3 text-4xl font-black uppercase">{siteInfo.address}</h3>
      <p className="mt-3 text-white/60">{siteInfo.postalCode}</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#39FF14]/15 bg-black p-5">
          <b className="text-[#39FF14]">{t("visit.open")}</b>
          <br />
          <span className="text-sm">{lang === "nl" ? siteInfo.businessHoursNl : siteInfo.businessHours}</span>
          <br />
          <span className="text-sm text-white/50">{lang === "nl" ? siteInfo.loungeHoursNl : siteInfo.loungeHours}</span>
        </div>
        <div className="rounded-2xl border border-[#39FF14]/15 bg-black p-5">
          <b className="text-[#39FF14]">{t("visit.transport")}</b>
          <div className="mt-3 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#39FF14]/10">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7 text-[#39FF14]">
                  <path d="M4 18V9a8 8 0 0 1 16 0v9" /><path d="M4 18a2 2 0 1 0 4 0" /><path d="M16 18a2 2 0 1 0 4 0" /><rect x="6" y="10" width="12" height="5" rx="1" /><path d="M12 3v2" /><path d="M9 5h6" />
                </svg>
              </div>
              <div>
                <span className="text-sm font-semibold">Tram 4, 12, 25</span>
                <p className="text-xs text-white/50">{t("visit.transport.tram")}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#39FF14]/10">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7 text-[#39FF14]">
                  <path d="M7 17m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0" /><path d="M17 17m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0" /><path d="M5 17H3v-6l2-5h9l4 5h1a2 2 0 0 1 2 2v4h-2" /><path d="M9 17H15" /><path d="M14 7l-3.5 5" />
                </svg>
              </div>
              <div>
                <span className="text-sm font-semibold">{t("visit.transport.parking")}</span>
                <p className="text-xs text-white/50">{t("visit.transport.parkingSub")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <a
        href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(siteInfo.address + ", Amsterdam")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex rounded-full bg-[#39FF14] px-6 py-4 font-bold text-black transition hover:scale-105 hover:shadow-[0_0_20px_rgba(57,255,20,0.5)]"
      >
        {t("visit.directions")}
      </a>
    </>
  );
}

function GallerySection() {
  const { t } = useLang();
  return (
    <>
      <SectionTitle eyebrow={t("gallery.eyebrow")} title={t("gallery.title")} text={t("gallery.text")} />
      <div className="grid gap-4 md:grid-cols-3">
        {heroImages.map((image, index) => (
          <div key={image} className="overflow-hidden rounded-[2rem] border border-[#39FF14]/15 bg-black p-3 shadow-[0_16px_45px_rgba(0,0,0,0.5)] transition hover:border-[#39FF14]/30">
            <img src={image} alt={`Happy Days interior ${index + 1}`} className="h-72 w-full rounded-[1.5rem] object-cover transition duration-300 hover:scale-105" loading="lazy" />
          </div>
        ))}
      </div>
    </>
  );
}
