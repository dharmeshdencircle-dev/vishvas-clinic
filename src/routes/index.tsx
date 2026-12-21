import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
// Doctor's photo, stored in the repo so it no longer depends on Lovable's asset storage.
// Web copy: 800×800 WebP (~35 KB). The full-size original stays in src/assets/dr-khushali.png.
import drKhushali from "@/assets/dr-khushali.webp";
import { siteUrl } from "@/lib/site";
import {
  Phone,
  MapPin,
  Instagram,
  MessageCircle,
  Bone,
  Hand,
  Footprints,
  Zap,
  Activity,
  Leaf,
  Stethoscope,
  Sparkles,
  Clock,
  CheckCircle2,
  Sun,
  Moon,
  HelpCircle,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dr. Khushali's Spine Clinic, Rajkot" },
      {
        name: "description",
        content:
          "રાજકોટની વિશ્વાસપાત્ર મહિલા કાઇરોપ્રેક્ટર ડૉ. ખુશાલી પટેલ દ્વારા Bone Setting સારવાર. કોઈ દવા નહીં, કોઈ ઈન્જેક્શન નહીં, કોઈ ઓપરેશન નહીં.",
      },
      { property: "og:url", content: siteUrl("/") },
    ],
    links: [
      { rel: "canonical", href: siteUrl("/") },
      { rel: "preload", as: "image", href: drKhushali, fetchpriority: "high" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Physician",
          name: "Dr. Khushali's Spine Clinic",
          alternateName: "Vishvas Clinic",
          medicalSpecialty: "Chiropractic",
          url: siteUrl("/"),
          telephone: "+91-96628-77200",
          image: siteUrl("/favicon.ico"),
          address: {
            "@type": "PostalAddress",
            streetAddress: "Vishvas Clinic, Ramnagar 6, near Akshar Day School, Kothariya Chowkdi",
            addressLocality: "Rajkot",
            addressRegion: "Gujarat",
            postalCode: "360002",
            addressCountry: "IN",
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
              opens: "10:00",
              closes: "13:00",
            },
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
              opens: "16:00",
              closes: "21:00",
            },
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: "Sunday",
              opens: "10:00",
              closes: "13:00",
            },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "શું સારવાર દરમિયાન દવા કે ઈન્જેક્શન આપવામાં આવે છે?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "ના. અમારી સારવાર સંપૂર્ણપણે દવા, ઈન્જેક્શન અને ઓપરેશન વગરની છે. માત્ર Bone Setting પદ્ધતિ દ્વારા કાયમી રાહત આપવામાં આવે છે.",
              },
            },
            {
              "@type": "Question",
              name: "કેટલા sessions જરૂરી પડે?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "મોટાભાગના દર્દીઓને ૩ થી ૫ sessions માં સ્પષ્ટ ફરક અનુભવાય છે.",
              },
            },
            {
              "@type": "Question",
              name: "શું સારવાર દરમિયાન દુખાવો થાય?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "ના. Bone Setting એ સલામત manual technique છે; મોટાભાગના દર્દીઓ પહેલા session પછી જ રાહત અનુભવે છે.",
              },
            },
            {
              "@type": "Question",
              name: "Appointment કેવી રીતે લેવી?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "+91 96628 77200 પર ફોન કે WhatsApp કરી સમય નક્કી કરો.",
              },
            },
            {
              "@type": "Question",
              name: "ક્લિનિક ક્યાં છે અને સમય શું છે?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "વિશ્વાસ ક્લિનિક, રામનગર ૬, કોઠારિયા ચોકડી, રાજકોટ. સોમ–શનિ ૧૦–૧, ૪–૯; રવિ ૧૦–૧.",
              },
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

const PHONE = "+919662877200";
const TEL = "tel:+919662877200";
const WHATSAPP = "https://wa.me/919662877200";
const INSTAGRAM = "https://www.instagram.com/vishvas_clinic_rajkot/";
const MAPS = "https://maps.app.goo.gl/ZttyqMB9EEZNJdxz7";
const MAPS_EMBED =
  "https://www.google.com/maps?q=Vishvas+Clinic+Ramnagar+Kothariya+Chowkdi+Rajkot&output=embed";

const services = [
  { icon: Bone, label: "ડોકનો દુખાવો" },
  { icon: Hand, label: "હાથનો દુખાવો" },
  { icon: Activity, label: "કમરનો દુખાવો" },
  { icon: Footprints, label: "પગનો દુખાવો" },
  { icon: Activity, label: "ગોઠણનો દુખાવો" },
  { icon: Zap, label: "હાથ-પગમાં ચડતી ખાલી" },
  { icon: Hand, label: "કોણીનો દુખાવો" },
  { icon: Hand, label: "ખભાનો દુખાવો" },
];

function Logo({ size = "sm" }: { size?: "sm" | "md" }) {
  const dims = size === "sm" ? "h-10" : "h-14";
  return (
    <div className={`${dims} inline-flex items-center gap-2.5`}>
      <div
        className="relative grid h-full aspect-square shrink-0 place-items-center rounded-md border-2 border-primary"
        style={{ background: "var(--logo-bg)" }}
      >
        <svg
          viewBox="0 0 24 32"
          className="h-[70%] w-auto"
          style={{ color: "var(--logo-fg)" }}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <path d="M12 3v26" />
          <path d="M8 6h8M7 10h10M6 14h12M6 18h12M7 22h10M8 26h8" />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span className="font-latin text-[11px] font-bold uppercase tracking-[0.14em] text-foreground sm:text-xs">
          Dr. Khushali's
        </span>
        <span className="font-latin text-[10px] font-medium uppercase tracking-[0.22em] text-primary sm:text-[11px]">
          Spine Clinic
        </span>
      </div>
    </div>
  );
}

function useTheme() {
  const [theme, setTheme] = useState<"dark" | "light">("light");
  useEffect(() => {
    const saved = (localStorage.getItem("theme") as "dark" | "light" | null) ?? "light";
    setTheme(saved);
    document.documentElement.classList.toggle("dark", saved === "dark");
  }, []);
  const toggle = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    localStorage.setItem("theme", next);
  };
  return { theme, toggle };
}

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border bg-card text-foreground transition hover:border-primary hover:text-primary sm:h-10 sm:w-10"
    >
      {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Index() {
  useScrollReveal();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <AboutDoctor />
        <Services />
        <HowItWorks />
        <WhyChooseUs />
        <Pricing />
        <Timing />
        <InstagramFeed />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}


function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-6">
        <a href="#hero" className="min-w-0">
          <Logo />
        </a>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <a
            href={TEL}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition hover:opacity-90 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <Phone className="h-3.5 w-3.5" />
            અત્યારે કૉલ કરો
          </a>
        </div>
      </div>
    </header>
  );
}

function SpineDecor() {
  return (
    <svg
      className="spine-anim pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]"
      viewBox="0 0 800 800"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <g stroke="#C0392B" strokeWidth="1.5" strokeLinecap="round">
        <path d="M400 60 Q 380 200 400 340 Q 420 480 400 620 Q 390 700 400 760" />
        {Array.from({ length: 18 }).map((_, i) => {
          const y = 80 + i * 38;
          const w = 70 - Math.abs(9 - i) * 3;
          return <path key={i} d={`M${400 - w} ${y} Q 400 ${y - 10} ${400 + w} ${y}`} />;
        })}
      </g>
    </svg>
  );
}

function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden spine-bg">
      <SpineDecor />
      <div className="relative mx-auto max-w-5xl px-4 pb-20 pt-16 text-center sm:px-6 sm:pt-24 md:pb-32 md:pt-32">
        <span className="reveal reveal-zoom inline-flex items-center gap-2 rounded-full border border-primary/40 bg-card/70 px-4 py-1.5 text-[11px] font-semibold text-primary backdrop-blur sm:text-xs">
          <Sparkles className="h-3 w-3 animate-pulse" />
          <span className="font-latin tracking-wider">YOUR SPINE, OUR PRIORITY</span>
        </span>


        <h1 className="reveal mt-6 font-display text-3xl font-extrabold leading-[1.25] text-foreground sm:text-5xl md:text-6xl">
          મણકા અને સાંધાના દુખાવામાંથી{" "}
          <span className="shimmer-text">કાયમી રાહત</span>
        </h1>

        <p className="reveal delay-1 mx-auto mt-6 max-w-xl text-base font-medium text-muted-foreground sm:text-lg">
          કોઈ દવા નહીં <span className="text-primary">•</span> કોઈ ઈન્જેક્શન નહીં{" "}
          <span className="text-primary">•</span> કોઈ ઓપરેશન નહીં
        </p>

        <p className="reveal delay-2 mt-3 text-sm text-muted-foreground sm:text-base">
          માત્ર ૩ થી ૫ સેશનમાં ફરક અનુભવો
        </p>

        <div className="reveal delay-3 mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="pulse-ring inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition duration-300 hover:translate-y-[-2px] hover:scale-[1.03] sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp પર સંપર્ક કરો
          </a>
          <a
            href="#timing"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-foreground/30 bg-transparent px-7 py-3.5 text-base font-semibold text-foreground transition duration-300 hover:scale-[1.03] hover:bg-foreground/5 sm:w-auto"
          >
            <Clock className="h-4 w-4" />
            ક્લિનિક નો સમય જુઓ
          </a>
        </div>

      </div>
    </section>
  );
}

function AboutDoctor() {
  return (
    <section id="about" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1fr_1.4fr] md:items-center">
        <div className="reveal reveal-left mx-auto w-full max-w-xs">
          <div className="float-slow relative mx-auto aspect-square w-full overflow-hidden rounded-full border-2 border-primary p-2 shadow-[var(--shadow-glow)] transition hover:scale-[1.02]">
            <img
              src={drKhushali}
              alt="ડૉ. ખુશાલી એચ. પટેલ"
              width={400}
              height={400}
              className="h-full w-full rounded-full object-cover"
              fetchPriority="high"
              decoding="async"
            />

          </div>
          <div className="mx-auto mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary/40 bg-card px-3 py-2 text-xs font-semibold text-primary">
            🏅 રાજકોટની શ્રેષ્ઠ મહિલા કાઇરોપ્રેક્ટર
          </div>
        </div>

        <div className="reveal reveal-right">
          <span className="font-latin text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">
            About
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
            ડૉ. ખુશાલી એચ. પટેલ
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            ડૉ. ખુશાલી એચ. પટેલ રાજકોટના એક અનુભવી અને વિશ્વાસપાત્ર{" "}
            <strong className="text-foreground">મહિલા કાઇરોપ્રેક્ટર</strong> છે. ૧૦+ વર્ષના
            અનુભવ સાથે, તેઓ <strong className="text-foreground">Bone Setting</strong>{" "}
            પદ્ધતિ દ્વારા ૧૦૦+ દર્દીઓને દવા, ઈન્જેક્શન કે ઓપરેશન વગર કાયમી રાહત આપી
            ચૂક્યા છે.
          </p>

          <div className="mt-7 grid grid-cols-3 gap-3 sm:gap-4">
            {[
              { k: "10+", v: "વર્ષનો અનુભવ" },
              { k: "100+", v: "સંતુષ્ટ દર્દીઓ" },
              { k: "3–5", v: "સેશનમાં રાહત" },
            ].map((s, i) => (
              <div
                key={s.v}
                className={`reveal delay-${i + 1} card-lift rounded-xl border border-border bg-card p-3 text-center sm:p-4`}
              >
                <div className="font-latin text-xl font-extrabold text-primary sm:text-3xl">
                  {s.k}
                </div>
                <div className="mt-1 text-[11px] text-muted-foreground sm:text-sm">
                  {s.v}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-[var(--surface)] px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-latin text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">
            Conditions Treated
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
            આ તકલીફોમાં અમે મદદ કરીએ છીએ
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            ફક્ત પુખ્ત વયના દર્દીઓ માટે
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
          {services.map(({ icon: Icon, label }, i) => (
            <div
              key={label}
              className={`reveal delay-${(i % 4) + 1} group card-lift rounded-2xl border border-border bg-background p-5 text-center hover:border-primary sm:p-6`}
            >
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-xl border border-primary/30 bg-primary/10 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                <Icon className="h-7 w-7 text-primary" />
              </div>
              <div className="mt-4 text-sm font-semibold text-foreground sm:text-base">
                {label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/sciatica"
            className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-card px-6 py-3 text-sm font-semibold text-foreground transition hover:border-primary hover:bg-primary/10"
          >
            સાઈટિકાની વિગતવાર સારવાર માર્ગદર્શિકા →
          </Link>
        </div>

      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      n: "૧",
      title: "ફોન કરો અને સમય નક્કી કરો",
      desc: "પહેલા ફોન કરો — appointment વગર સીધા આવવાનું ટાળો.",
    },
    {
      n: "૨",
      title: "ડૉ. ખુશાલી તમારી સ્થિતિ તપાસે છે",
      desc: "ઊંડાણથી તપાસ અને યોગ્ય નિદાન કર્યા પછી જ સારવારની યોજના.",
    },
    {
      n: "૩",
      title: "Bone Setting સારવાર શરૂ",
      desc: "માત્ર ૩ થી ૫ સેશનમાં ફરક અનુભવો — દવા વગર, કાયમી રાહત.",
    },
  ];

  return (
    <section id="how" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-latin text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">
            Process
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
            સારવાર કેવી રીતે કામ કરે છે?
          </h2>
        </div>

        <ol className="relative mt-12 grid gap-5 md:grid-cols-3">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent md:block" />
          {steps.map((s, i) => (
            <li
              key={s.n}
              className={`reveal delay-${i + 1} card-lift group relative rounded-2xl border border-border bg-card p-6 text-center`}
            >
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-full border-2 border-primary bg-background font-display text-2xl font-bold text-primary transition-transform duration-500 group-hover:rotate-[360deg]">
                {s.n}
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-foreground">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.desc}
              </p>
            </li>
          ))}

        </ol>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const items = [
    {
      icon: Leaf,
      title: "દવા વગર સારવાર",
      desc: "Bone Setting દ્વારા, બિલકુલ કુદરતી પદ્ધતિથી રાહત.",
    },
    {
      icon: Stethoscope,
      title: "અનુભવી મહિલા ડૉક્ટર",
      desc: "મહિલા દર્દીઓ માટે સુરક્ષિત અને આરામદાયક વાતાવરણ.",
    },
    {
      icon: Sparkles,
      title: "ઝડપી પરિણામ",
      desc: "માત્ર ૩ થી ૫ સેશનમાં સ્પષ્ટ ફરક અનુભવો.",
    },
  ];

  return (
    <section className="bg-[var(--surface)] px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-latin text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">
            Why Choose Us
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
            અમને કેમ પસંદ કરશો?
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className={`reveal delay-${i + 1} card-lift group rounded-2xl border border-border bg-background p-7`}
            >
              <div className="grid h-14 w-14 place-items-center rounded-xl border border-primary/30 bg-primary/10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                <Icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-foreground">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {desc}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-latin text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">
            Pricing
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
            સારવારની ફી
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="reveal reveal-left card-lift rounded-2xl border border-border bg-card p-7 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              પ્રથમ મુલાકાત
            </p>
            <p className="mt-1 font-latin text-xs text-muted-foreground">Consultation</p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-primary">
              <CheckCircle2 className="h-5 w-5" />
              <span className="font-display text-xl font-bold">બિલકુલ મફત</span>
            </div>
          </div>
          <div className="reveal reveal-right card-lift rounded-2xl border-2 border-primary bg-card p-7 text-center shadow-[var(--shadow-glow)]">
            <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              સારવાર સેશન
            </p>
            <p className="mt-1 font-latin text-xs text-muted-foreground">Per Session</p>
            <p className="mt-5 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              <span className="font-latin">₹300 – ₹500</span>
            </p>
            <p className="mt-2 text-sm text-muted-foreground">પ્રતિ સેશન</p>
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-muted-foreground sm:text-sm">
          ફી સારવારની જટિલતા પ્રમાણે નક્કી થાય છે
        </p>
      </div>
    </section>
  );
}

function Timing() {
  return (
    <section id="timing" className="bg-[var(--surface)] px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <span className="font-latin text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">
            Clinic Hours
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
            ક્લિનિકનો સમય
          </h2>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-background">
          <div className="grid grid-cols-[1fr_2fr] gap-4 border-b border-border p-5 sm:p-6">
            <div className="font-display text-base font-bold text-foreground sm:text-lg">
              સોમ – શનિ
            </div>
            <div className="text-right text-sm text-muted-foreground sm:text-base">
              <div>સવારે ૧૦:૦૦ – બપોરે ૧:૦૦</div>
              <div>સાંજે ૪:૦૦ – રાત ૯:૦૦</div>
            </div>
          </div>
          <div className="grid grid-cols-[1fr_2fr] gap-4 p-5 sm:p-6">
            <div className="font-display text-base font-bold text-foreground sm:text-lg">
              રવિવાર
            </div>
            <div className="text-right text-sm text-muted-foreground sm:text-base">
              સવારે ૧૦:૦૦ – બપોરે ૧:૦૦
            </div>
          </div>
        </div>

        <p className="mt-6 text-center font-display text-base font-bold text-foreground sm:text-lg">
          અગાઉથી ફોન કરીને સમય નક્કી કરો
        </p>

        <div className="mt-6 text-center">
          <a
            href={TEL}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-[var(--shadow-glow)]"
          >
            <Phone className="h-4 w-4" />
            અત્યારે કૉલ કરો
          </a>
        </div>
      </div>
    </section>
  );
}

function InstagramFeed() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://elfsightcdn.com/platform.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <section id="instagram" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-latin text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">
            Instagram
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
            Instagram પર અમારી સાથે જોડાઓ
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            દર્દીઓના અનુભવ, Reels અને Updates
          </p>
        </div>

        <div className="mt-10">
          <div className="elfsight-app-536d9d11-8786-4d6b-ac2c-596b76f3d7a7" data-elfsight-app-lazy="" />
        </div>

        <div className="mt-8 text-center">
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-card px-6 py-3 text-sm font-semibold text-foreground transition hover:border-primary hover:bg-primary/10"
          >
            <Instagram className="h-4 w-4 text-primary" />
            Instagram પર ફૉલો કરો
          </a>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const items = [
    {
      q: "શું સારવાર દરમિયાન દવા કે ઈન્જેક્શન આપવામાં આવે છે?",
      a: "ના. અમારી સારવાર સંપૂર્ણપણે દવા, ઈન્જેક્શન અને ઓપરેશન વગરની છે. માત્ર Bone Setting પદ્ધતિ દ્વારા કાયમી રાહત આપવામાં આવે છે.",
    },
    {
      q: "કેટલા sessions જરૂરી પડે?",
      a: "મોટાભાગના દર્દીઓને ૩ થી ૫ sessions માં સ્પષ્ટ ફરક અનુભવાય છે. દુખાવાની તીવ્રતા પ્રમાણે ડૉ. ખુશાલી પ્રથમ assessment પછી ચોક્કસ યોજના આપે છે.",
    },
    {
      q: "શું સારવાર દરમિયાન દુખાવો થાય?",
      a: "ના. Bone Setting એ સલામત manual technique છે. મોટાભાગના દર્દીઓ પહેલા session પછી જ રાહતની અનુભૂતિ કરે છે.",
    },
    {
      q: "Appointment કેવી રીતે લેવી?",
      a: "પહેલા +91 96628 77200 પર ફોન કે WhatsApp કરો અને સમય નક્કી કરો. appointment વગર સીધા આવવાનું ટાળો.",
    },
    {
      q: "ક્લિનિક ક્યાં આવેલું છે અને સમય શું છે?",
      a: "વિશ્વાસ ક્લિનિક, રામનગર ૬, અક્ષર ડે સ્કૂલ પાસે, કોઠારિયા ચોકડી, રાજકોટ. સોમ–શનિ: ૧૦:૦૦–૧:૦૦ અને ૪:૦૦–૯:૦૦. રવિવાર: ૧૦:૦૦–૧:૦૦.",
    },
  ];
  return (
    <section id="faq" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <span className="font-latin text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">
            FAQ
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
            વારંવાર પૂછાતા પ્રશ્નો
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            તમારા સામાન્ય સવાલોના જવાબો
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {items.map((it, i) => (
            <details
              key={it.q}
              className={`reveal delay-${(i % 5) + 1} group rounded-2xl border border-border bg-card p-5 transition hover:border-primary/60`}
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                <span className="flex items-start gap-3 font-display text-base font-semibold text-foreground sm:text-lg">
                  <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  {it.q}
                </span>
                <span className="mt-1 text-primary transition-transform duration-300 group-open:rotate-45 text-2xl leading-none">
                  +
                </span>
              </summary>
              <p className="mt-4 pl-8 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {it.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-[var(--surface)] px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
            અમારો સંપર્ક
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-background p-6 sm:p-8">
            <div className="space-y-5">
              <div className="flex gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-primary" />
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  વિશ્વાસ ક્લિનિક, રામનગર ૬, અક્ષર ડે સ્કૂલ પાસે, કોઠારિયા ચોકડી, રાજકોટ – ૩૬૦૦૦૨
                </p>
              </div>
              <div className="flex gap-3">
                <Phone className="h-5 w-5 shrink-0 text-primary" />
                <a href={TEL} className="font-latin text-base font-semibold text-foreground hover:text-primary">
                  +91 96628 77200
                </a>
              </div>
              <div className="flex gap-3">
                <Clock className="h-5 w-5 shrink-0 text-primary" />
                <div className="text-sm text-muted-foreground sm:text-base">
                  <div>સોમ – શનિ: ૧૦:૦૦ – ૧:૦૦, ૪:૦૦ – ૯:૦૦</div>
                  <div>રવિવાર: ૧૦:૦૦ – ૧:૦૦</div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
              >
                <MessageCircle className="h-4 w-4" />
                વોટ્સએપ
              </a>
              <a
                href={TEL}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-foreground/30 px-5 py-3 text-sm font-semibold text-foreground hover:bg-foreground/5"
              >
                <Phone className="h-4 w-4" />
                કૉલ કરો
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-background">
            <iframe
              title="Vishvas Clinic Location"
              src={MAPS_EMBED}
              className="h-72 w-full md:h-full"
              style={{ border: 0, filter: "var(--map-filter)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 text-center">
        <Logo />
        <p className="font-latin text-xs italic tracking-wide text-primary">
          Your Spine, Our Priority
        </p>
        <a
          href={INSTAGRAM}
          target="_blank"
          rel="noopener noreferrer"
          className="grid h-10 w-10 place-items-center rounded-full border border-border text-muted-foreground transition hover:border-primary hover:text-primary"
          aria-label="Instagram"
        >
          <Instagram className="h-4 w-4" />
        </a>
        <p className="text-xs text-muted-foreground">
          © 2026 Dr. Khushali's Spine Clinic, Rajkot. સર્વ હક્કો સુરક્ષિત.
        </p>
        <p className="text-[11px] tracking-wide text-muted-foreground/80">
          This site is developed using AI by Dr. Khushali
        </p>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="pulse-ring fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-[var(--shadow-glow)] transition hover:scale-110"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
