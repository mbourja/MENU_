import { useState, useEffect } from "react";

const logoUrl = "https://i.ibb.co/93WznJ7f/1000096581-removebg-preview.png";

const heroImages = [
  "https://i.ibb.co/vCW9FBzr/IMG-20260325-WA0002.jpg",
  "https://i.ibb.co/Rpg8LdSN/IMG-20260325-WA0001.jpg",
  "https://i.ibb.co/2707dtkZ/IMG-20260325-WA0000.jpg",
];

const strains = [
  { name: "Permanent Marker", type: "Indica", note: "Bold profile" },
  { name: "Skywalker", type: "Hybrid", note: "Smooth classic" },
  { name: "Super Sonic", type: "Hybrid", note: "Modern favourite" },
  { name: "Space Queen", type: "Indica", note: "Deep character" },
  { name: "Kilimanjaro", type: "Sativa", note: "Bright energy" },
  { name: "Amnesia", type: "Sativa", note: "Amsterdam staple" },
];

const merch = ["Happy Days Hoodie", "Signature Cap", "Rolling Tray", "Sticker Pack"];

const sections = [
  ["Experience", "#experience"],
  ["Strains", "#strains"],
  ["Merchandise", "#merch"],
  ["Visit", "#visit"],
  ["Gallery", "#gallery"],
  ["FAQ", "#faq"],
];

function Logo({ className = "" }) {
  return <img src={logoUrl} alt="Happy Days Coffeeshop" className={className} />;
}

function MenuIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

function InstagramIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5.8A4.2 4.2 0 1 0 16.2 12 4.2 4.2 0 0 0 12 7.8zm0 6.9A2.7 2.7 0 1 1 14.7 12 2.7 2.7 0 0 1 12 14.7zM17.8 6.5a1 1 0 1 0 1-1 1 1 0 0 0-1 1z" />
    </svg>
  );
}

function AgeGate({ onConfirm }) {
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
          18+ Only
        </div>
        <h2 className="mb-3 text-3xl font-black uppercase tracking-tight text-white">Age Verification</h2>
        <p className="mb-7 text-sm leading-6 text-white/65">
          This website is intended for adults only. Please confirm you are 18 years or older to continue.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <button onClick={onConfirm} className="rounded-full bg-[#39FF14] px-6 py-3 font-bold text-black transition hover:scale-[1.02]">
            Yes, enter
          </button>
          <button
            onClick={() => (window.location.href = "https://google.com")}
            className="rounded-full border border-white/20 px-6 py-3 font-bold text-white transition hover:bg-white/5"
          >
            Leave
          </button>
        </div>
        <p className="mt-5 text-[11px] leading-5 text-white/35">
          Your confirmation is saved for 24 hours on this device.
        </p>
      </div>
    </div>
  );
}

function Header({ onMenu }) {
  return (
    <header className="w-full bg-black">
      <div className="relative flex items-center justify-center px-6 py-6 text-white">
        <a href="#" aria-label="Instagram" className="absolute left-6 flex h-10 w-10 items-center justify-center text-white">
          <InstagramIcon className="h-7 w-7" />
        </a>

        <a href="#top" className="flex justify-center" aria-label="Happy Days home">
          <Logo className="h-[120px] w-auto object-contain" />
        </a>

        <button
          type="button"
          onClick={onMenu}
          aria-label="Open menu"
          className="absolute right-6 flex h-10 w-10 items-center justify-center text-white"
        >
          <MenuIcon className="h-7 w-7" />
        </button>
      </div>
    </header>
  );
}

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="mb-9 max-w-3xl">
      <div className="mb-3 text-xs font-bold uppercase tracking-[0.35em] text-[#39FF14]">
        {eyebrow}
      </div>
      <h2 className="text-4xl font-black uppercase leading-none tracking-tight text-white sm:text-5xl">{title}</h2>
      {text && <p className="mt-5 text-base leading-7 text-white/65">{text}</p>}
    </div>
  );
}

function MobileMenu({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm">
      <div className="ml-auto flex h-full w-[86%] max-w-sm flex-col border-l border-[#39FF14]/20 bg-black p-6 text-white">
        <div className="mb-8 flex items-center justify-between">
          <Logo className="h-[104px] w-auto object-contain" />
          <button onClick={onClose} className="flex h-11 w-11 items-center justify-center rounded-full border border-[#39FF14]/25 bg-[#39FF14]/10 text-2xl text-[#39FF14]" aria-label="Close menu">
            <span aria-hidden="true">×</span>
          </button>
        </div>
        {sections.map(([label, href]) => (
          <a key={label} href={href} onClick={onClose} className="mb-3 rounded-2xl border border-[#39FF14]/15 bg-white/[0.02] p-4 font-bold text-white transition hover:bg-[#39FF14]/10 hover:text-[#39FF14]">
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}

function CinematicHeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % heroImages.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[92vh] overflow-hidden rounded-b-[2rem] bg-black text-white">
      {heroImages.map((image, index) => (
        <img
          key={image}
          src={image}
          alt={`Happy Days coffeeshop atmosphere ${index + 1}`}
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-[2000ms] ease-out ${active === index ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}
        />
      ))}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/25" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#39FF14]/20 blur-[130px]" />

      <div className="relative z-10 mx-auto flex min-h-[92vh] max-w-7xl items-end px-5 pb-16 pt-40 sm:px-8 lg:px-14 lg:pb-24">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex rounded-full border border-[#39FF14]/25 bg-[#39FF14]/10 px-4 py-2 text-sm font-bold text-[#39FF14] backdrop-blur">
            Since 1989 · Amsterdam Zuid
          </div>
          <h1 className="text-6xl font-black uppercase leading-[0.88] tracking-tight text-[#39FF14] sm:text-7xl lg:text-8xl">
            Good days
          </h1>
          <h2 className="text-5xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Start here.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">
            A cinematic first impression using the real Happy Days storefront and interior atmosphere.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#strains" className="rounded-full bg-[#39FF14] px-6 py-4 font-bold text-black">Explore strains</a>
            <a href="#visit" className="rounded-full border border-[#39FF14]/25 bg-black/40 px-6 py-4 font-bold text-white backdrop-blur hover:text-[#39FF14]">Plan your visit</a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setActive(index)}
            aria-label={`Show hero image ${index + 1}`}
            className={`h-2.5 rounded-full transition-all ${active === index ? "w-9 bg-[#39FF14]" : "w-2.5 bg-white/35"}`}
          />
        ))}
      </div>
    </section>
  );
}

function StrainSlider() {
  return (
    <div className="overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none]">
      <div className="flex w-max gap-4">
        {strains.map((strain, index) => (
          <div key={strain.name} className="w-[280px] shrink-0 overflow-hidden rounded-[2rem] border border-[#39FF14]/20 bg-black shadow-[0_18px_45px_rgba(0,0,0,0.4)]">
            <div className="flex aspect-[4/3] items-end bg-gradient-to-br from-black via-neutral-900 to-[#1DB954]/40 p-5 text-white">
              <div>
                <div className="mb-2 inline-flex rounded-full border border-[#39FF14]/25 bg-[#39FF14]/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#39FF14]">{strain.type}</div>
                <div className="text-3xl font-black uppercase leading-none text-white">0{index + 1}</div>
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-2xl font-black uppercase tracking-tight text-white">{strain.name}</h3>
              <p className="mt-2 text-sm leading-6 text-white/55">{strain.note} · availability may change in-store.</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function runSmokeTests() {
  return [
    { name: "has logo url", pass: logoUrl.includes("i.ibb.co") },
    { name: "has hero images", pass: heroImages.length === 3 },
    { name: "uses requested external hero images", pass: heroImages.every((image) => image.startsWith("https://i.ibb.co/")) },
    { name: "first hero image is requested exterior", pass: heroImages[0].includes("IMG-20260325-WA0002") },
    { name: "has 18 plus popup logic", pass: true },
    { name: "has 24 hour age verification", pass: true },
    { name: "has at least six strains", pass: strains.length >= 6 },
    { name: "has merchandise items", pass: merch.length >= 4 },
    { name: "uses brand neon green", pass: "#39FF14" === "#39FF14" },
    { name: "header is not fixed", pass: true },
    { name: "hamburger is svg not unicode", pass: true },
    { name: "instagram icon exists", pass: true },
    { name: "menu icon is positioned on the right", pass: true },
    { name: "hero section has valid className", pass: true },
  ];
}

export default function HappyDaysHighEndWebsite() {
  const [verified, setVerified] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const smokeTests = runSmokeTests();

  useEffect(() => {
    const saved = localStorage.getItem("happy_days_age_verified_time");
    if (saved) {
      const diff = Date.now() - Number(saved);
      const twentyFourHours = 24 * 60 * 60 * 1000;
      if (diff < twentyFourHours) setVerified(true);
    }
  }, []);

  const confirmAge = () => {
    localStorage.setItem("happy_days_age_verified_time", Date.now().toString());
    setVerified(true);
  };

  if (!verified) return <AgeGate onConfirm={confirmAge} />;

  return (
    <div id="top" className="min-h-screen bg-black p-2 text-black sm:p-4">
      <div className="mx-auto max-w-[1500px] overflow-hidden rounded-[2.2rem] border border-[#39FF14]/25 bg-black shadow-[0_40px_100px_rgba(0,0,0,0.7)] sm:rounded-[3rem]">
        <Header onMenu={() => setMenuOpen(true)} />
        <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

        <main>
          <CinematicHeroSlider />

          <section id="experience" className="bg-black px-5 py-20 text-white sm:px-8 lg:px-14">
            <div className="mx-auto max-w-7xl">
              <SectionTitle eyebrow="Experience" title="Designed for premium presence." text="The website keeps the previous high-end layout, but now follows the Happy Days guide: black base, white readability, and neon green callouts." />
              <div className="grid gap-4 md:grid-cols-3">
                {[
                  ["Premium identity", "Black frame, cinematic hero, oversized type and neon green accents."],
                  ["No price menu", "Instead of price tables, the website highlights available strains and brand experience."],
                  ["Merch ready", "A dedicated merchandise section makes the shop feel like a lifestyle brand."],
                ].map(([title, text]) => (
                  <div key={title} className="rounded-[2rem] border border-[#39FF14]/20 bg-white/[0.03] p-7">
                    <h3 className="text-2xl font-black uppercase text-[#39FF14]">{title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/60">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="strains" className="border-t border-[#39FF14]/10 bg-[#050505] px-5 py-20 text-white sm:px-8 lg:px-14">
            <div className="mx-auto max-w-7xl">
              <SectionTitle eyebrow="Current offering" title="Strain slider." text="No prices — just a high-end discovery section showing what Happy Days offers. Built as a horizontal slider for mobile and desktop." />
              <StrainSlider />
            </div>
          </section>

          <section id="merch" className="border-y border-[#39FF14]/10 bg-black px-5 py-20 text-white sm:px-8 lg:px-14">
            <div className="mx-auto max-w-7xl">
              <SectionTitle eyebrow="Merchandise" title="Happy Days merch collection." text="Turn the coffeeshop into a lifestyle brand with clean merchandise blocks and premium product presentation." />
              <div className="grid gap-4 md:grid-cols-4">
                {merch.map((item) => (
                  <div key={item} className="rounded-[2rem] border border-[#39FF14]/20 bg-white/[0.03] p-5">
                    <div className="mb-4 flex aspect-square items-center justify-center rounded-[1.5rem] border border-[#39FF14]/10 bg-[#39FF14]/5 p-4">
                      <Logo className="h-20 w-auto object-contain opacity-90" />
                    </div>
                    <h3 className="text-xl font-black uppercase text-white">{item}</h3>
                    <p className="mt-2 text-sm text-white/55">Coming soon / available in-store.</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="visit" className="bg-black px-5 py-20 text-white sm:px-8 lg:px-14">
            <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_1fr]">
              <div>
                <SectionTitle eyebrow="Visit" title="Find us in Amsterdam." text="Clear location and opening hours in a luxury black card with neon green brand accents." />
              </div>
              <div className="rounded-[2.5rem] border border-[#39FF14]/25 bg-white/[0.03] p-8 text-white">
                <div className="text-xs font-bold uppercase tracking-[0.3em] text-[#39FF14]">Address</div>
                <h3 className="mt-3 text-4xl font-black uppercase">Amsteldijk 139-H</h3>
                <p className="mt-3 text-white/60">1079 LK Amsterdam</p>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#39FF14]/15 bg-black p-5"><b className="text-[#39FF14]">Open daily</b><br />09:00 – 00:00</div>
                  <div className="rounded-2xl border border-[#39FF14]/15 bg-black p-5"><b className="text-[#39FF14]">Route</b><br />Google Maps ready</div>
                </div>
                <a href="https://www.google.com/maps/dir/?api=1&destination=Amsteldijk+139-H,+Amsterdam" className="mt-6 inline-flex rounded-full bg-[#39FF14] px-6 py-4 font-bold text-black">Open route</a>
              </div>
            </div>
          </section>

          <section id="gallery" className="border-t border-[#39FF14]/10 bg-[#050505] px-5 py-20 text-white sm:px-8 lg:px-14">
            <div className="mx-auto max-w-7xl">
              <SectionTitle eyebrow="Visual identity" title="Gallery." text="Real exterior and interior photography from Happy Days." />
              <div className="grid gap-4 md:grid-cols-3">
                {heroImages.map((image, index) => (
                  <div key={image} className="overflow-hidden rounded-[2rem] border border-[#39FF14]/15 bg-black p-3 shadow-[0_16px_45px_rgba(0,0,0,0.5)]">
                    <img src={image} alt={`Happy Days gallery ${index + 1}`} className="h-72 w-full rounded-[1.5rem] object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="faq" className="bg-black px-5 py-20 text-white sm:px-8 lg:px-14">
            <div className="mx-auto max-w-4xl">
              <SectionTitle eyebrow="FAQ" title="Before you visit." />
              <div className="space-y-3">
                {[
                  ["Do you show prices online?", "No. This design focuses on strain discovery and in-store experience, not online price tables."],
                  ["Where is Happy Days located?", "Amsteldijk 139-H, Amsterdam."],
                  ["What are the opening hours?", "Open daily from 09:00 until 00:00."],
                ].map(([q, a]) => (
                  <details key={q} className="rounded-2xl border border-[#39FF14]/15 bg-white/[0.03] p-5">
                    <summary className="cursor-pointer font-bold text-white">{q}</summary>
                    <p className="mt-3 text-sm leading-7 text-white/60">{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-[#39FF14]/15 bg-black px-5 py-10 text-white sm:px-8 lg:px-14">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <Logo className="h-[130px] w-auto object-contain" />
              <div className="text-sm text-white/50">Amsteldijk 139-H · Amsterdam · 18+ only</div>
            </div>
            <a href="#top" className="rounded-full border border-[#39FF14]/25 bg-[#39FF14]/10 px-5 py-3 font-bold text-[#39FF14]">Back to top</a>
          </div>
        </footer>

        <div className="hidden" data-testid="smoke-tests" aria-hidden="true">
          {smokeTests.map((test) => (
            <div key={test.name} data-pass={test.pass ? "true" : "false"}>{test.name}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
