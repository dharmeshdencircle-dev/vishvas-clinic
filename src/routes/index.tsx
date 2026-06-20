import { createFileRoute } from "@tanstack/react-router";
import {
  Phone,
  MapPin,
  Instagram,
  Leaf,
  Stethoscope,
  Sparkles,
  ShieldCheck,
  Hand,
  Footprints,
  Activity,
  Zap,
  ArrowRight,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vishvas Clinic, Rajkot | ડૉ. ખુશાલી એચ. પટેલ - કાઇરોપ્રેક્ટર" },
      {
        name: "description",
        content:
          "વિશ્વાસ સાથે સારવાર, દવા વગર રાહત. રાજકોટની વિશ્વાસપાત્ર મહિલા કાઇરોપ્રેક્ટર ડૉ. ખુશાલી પટેલ દ્વારા Bone Setting સારવાર. કોઈ દવા નહીં, કોઈ ઈન્જેક્શન નહીં.",
      },
      { property: "og:title", content: "Vishvas Clinic - Rajkot" },
      {
        property: "og:description",
        content: "વિશ્વાસ સાથે સારવાર, દવા વગર રાહત",
      },
    ],
  }),
  component: Index,
});

// Placeholder – user will replace with real number
const WHATSAPP_NUMBER = "919999999999";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "નમસ્તે, મારે Vishvas Clinic માં appointment લેવી છે.",
)}`;
const MAPS_LINK = "https://maps.app.goo.gl/ZttyqMB9EEZNJdxz7";
const INSTAGRAM_LINK = "https://www.instagram.com/vishvas_clinic_2019/";

const services = [
  { icon: Activity, label: "ડોકનો દુખાવો" },
  { icon: Hand, label: "હાથનો દુખાવો" },
  { icon: Activity, label: "કમરનો દુખાવો" },
  { icon: Footprints, label: "પગનો દુખાવો" },
  { icon: Activity, label: "ગોઠણનો દુખાવો" },
  { icon: Zap, label: "હાથ-પગમાં ચડતી ખાલી" },
  { icon: Hand, label: "કોણીનો દુખાવો" },
  { icon: Activity, label: "ખભાનો દુખાવો" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <AboutDoctor />
        <Services />
        <WhyChooseUs />
        <HowItWorks />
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
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="#hero" className="flex min-w-0 items-center gap-2.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[image:var(--gradient-accent)] text-primary-foreground shadow-[var(--shadow-soft)]">
            <Leaf className="h-5 w-5" />
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-display text-base font-bold text-primary sm:text-lg">
              Vishvas Clinic
            </span>
            <span className="truncate text-[11px] text-muted-foreground">
              ડૉ. ખુશાલી એચ. પટેલ
            </span>
          </span>
        </a>
        <a
          href="#contact"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition hover:opacity-90 sm:px-5 sm:py-2.5 sm:text-sm"
        >
          સંપર્ક કરો
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* decorative blobs */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16 md:pb-28 md:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/70 px-4 py-1.5 text-xs font-semibold text-primary shadow-[var(--shadow-soft)] backdrop-blur sm:text-sm">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            વિશ્વાસ સાથે સારવાર, દવા વગર રાહત
          </span>

          <h1 className="mt-6 font-display text-3xl font-extrabold leading-[1.2] text-foreground sm:text-5xl md:text-6xl">
            મણકા અને સાંધાના દુખાવામાંથી{" "}
            <span className="bg-[image:var(--gradient-accent)] bg-clip-text text-transparent">
              કાયમી રાહત
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
            કોઈ દવા નહીં · કોઈ ઈન્જેક્શન નહીં · કોઈ ઓપરેશન નહીં
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition hover:translate-y-[-1px] hover:opacity-95 sm:w-auto"
            >
              <Phone className="h-4 w-4" />
              અત્યારે સંપર્ક કરો
            </a>
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary/30 bg-card px-7 py-3.5 text-base font-semibold text-primary shadow-[var(--shadow-soft)] transition hover:bg-primary-soft sm:w-auto"
            >
              <MapPin className="h-4 w-4" />
              ક્લિનિક શોધો
            </a>
          </div>

          <div className="mx-auto mt-12 grid max-w-2xl grid-cols-3 gap-3 sm:gap-6">
            {[
              { k: "100%", v: "દવા વગર" },
              { k: "8+", v: "સારવારના પ્રકારો" },
              { k: "મહિલા", v: "ડૉક્ટર" },
            ].map((s) => (
              <div
                key={s.v}
                className="rounded-2xl border border-border/70 bg-card/70 p-3 backdrop-blur sm:p-5"
              >
                <div className="font-display text-xl font-bold text-primary sm:text-3xl">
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

function AboutDoctor() {
  return (
    <section id="about" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1fr_1.3fr] md:items-center">
        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute inset-0 -rotate-3 rounded-[2rem] bg-[image:var(--gradient-accent)] opacity-90" />
          <div className="relative rounded-[2rem] bg-card p-8 shadow-[var(--shadow-card)]">
            <div className="grid h-20 w-20 place-items-center rounded-2xl bg-primary-soft">
              <Stethoscope className="h-10 w-10 text-primary" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold text-foreground">
              ડૉ. ખુશાલી એચ. પટેલ
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              કાઇરોપ્રેક્ટર · Bone Setting
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
              <ShieldCheck className="h-3.5 w-3.5 text-accent" />
              મહિલા કાઇરોપ્રેક્ટર
            </div>
          </div>
        </div>

        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            About
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
            ડૉ. ખુશાલી એચ. પટેલ વિશે
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            ડૉ. ખુશાલી રાજકોટની વિશ્વાસપાત્ર <strong className="text-foreground">મહિલા કાઇરોપ્રેક્ટર</strong> છે. તેઓ દવા વગરની{" "}
            <strong className="text-foreground">Bone Setting</strong> પદ્ધતિ દ્વારા મણકા,
            સાંધા અને સ્નાયુઓના દુખાવામાંથી કાયમી રાહત આપે છે. દરેક દર્દીની સ્થિતિ
            સમજીને, શાંતિ અને કાળજી સાથે વ્યક્તિગત સારવાર પૂરી પાડવામાં આવે છે —
            કોઈ ઈન્જેક્શન કે ઓપરેશન વગર.
          </p>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
            મહિલા દર્દીઓ માટે ખાસ સુરક્ષિત અને આરામદાયક વાતાવરણ — જ્યાં વિશ્વાસ
            સારવારનો પાયો છે.
          </p>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section
      id="services"
      className="px-4 py-16 sm:px-6 sm:py-24"
      style={{ background: "var(--gradient-soft)" }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Conditions Treated
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
            આ દુખાવાઓ માં અમે મદદ કરીએ છીએ
          </h2>
          <p className="mt-4 text-muted-foreground">
            દવા વગર, ધીરે ધીરે અને કાયમી રાહત માટેની વિશિષ્ટ સારવાર
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
          {services.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="group rounded-2xl border border-border/70 bg-card p-5 text-center shadow-[var(--shadow-soft)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-card)] sm:p-6"
            >
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-primary-soft transition group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="h-7 w-7 text-primary transition group-hover:text-primary-foreground" />
              </div>
              <div className="mt-4 text-sm font-semibold text-foreground sm:text-base">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const items = [
    {
      icon: Leaf,
      title: "દવા વગર સારવાર",
      desc: "Bone Setting પદ્ધતિથી, કોઈ દવા, ઈન્જેક્શન કે ઓપરેશન વિના સંપૂર્ણ રાહત.",
    },
    {
      icon: Stethoscope,
      title: "અનુભવી મહિલા ડૉક્ટર",
      desc: "મહિલા દર્દીઓ માટે સુરક્ષિત, ખાનગી અને આરામદાયક વાતાવરણ.",
    },
    {
      icon: Sparkles,
      title: "વિશ્વાસ અને કાળજી",
      desc: "દર્દીનો વિશ્વાસ અમારી સૌથી મોટી તાકાત છે — દરેક સારવારમાં અપાર કાળજી.",
    },
  ];

  return (
    <section id="why" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Why Choose Us
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
            અમને કેમ પસંદ કરશો?
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="relative overflow-hidden rounded-3xl border border-border/70 bg-card p-7 shadow-[var(--shadow-soft)]"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/5" />
              <div className="relative">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[image:var(--gradient-accent)] text-primary-foreground shadow-[var(--shadow-soft)]">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-foreground">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      n: "૧",
      title: "તમારી સમસ્યા જણાવો",
      desc: "ક્લિનિકમાં આવો અથવા ફોન કરો — તમારી તકલીફ ખુલ્લા મને જણાવો.",
    },
    {
      n: "૨",
      title: "તપાસ અને નિદાન",
      desc: "ડૉ. ખુશાલી તમારી સ્થિતિ ઊંડાણથી સમજશે અને યોગ્ય નિદાન કરશે.",
    },
    {
      n: "૩",
      title: "Bone Setting સારવાર",
      desc: "દવા વગર, ધીરે ધીરે અને કાયમી રાહત — તમારી પોતાની ગતિએ.",
    },
  ];

  return (
    <section
      id="how"
      className="px-4 py-16 sm:px-6 sm:py-24"
      style={{ background: "var(--gradient-soft)" }}
    >
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            How it works
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
            સારવાર કેવી રીતે થાય છે?
          </h2>
        </div>

        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li
              key={s.n}
              className="relative rounded-3xl border border-border/70 bg-card p-7 shadow-[var(--shadow-soft)]"
            >
              <div className="flex items-center gap-4">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-primary text-2xl font-bold text-primary-foreground shadow-[var(--shadow-soft)]">
                  {s.n}
                </div>
                <div className="h-px flex-1 bg-gradient-to-r from-accent/60 to-transparent" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-foreground">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {s.desc}
              </p>
              <span className="absolute right-5 top-5 font-display text-5xl font-bold text-primary/5">
                0{i + 1}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Contact
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
            અમારો સંપર્ક કરો
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-border/70 bg-card p-7 shadow-[var(--shadow-soft)] sm:p-9">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-soft">
              <MapPin className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-foreground">
              Vishvas Clinic
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Ramnagar 6, Nr. Akshar Day School,
              <br />
              Kothariya Chowkdi, Rajkot,
              <br />
              Gujarat 360002
            </p>

            <div className="mt-7 flex flex-col gap-3">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition hover:opacity-90 sm:text-base"
              >
                <Phone className="h-4 w-4" />
                WhatsApp પર સંપર્ક કરો
              </a>
              <a
                href={INSTAGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/30 bg-card px-6 py-3 text-sm font-semibold text-primary transition hover:bg-primary-soft sm:text-base"
              >
                <Instagram className="h-4 w-4" />
                Instagram પર ફૉલો કરો
              </a>
              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-muted sm:text-base"
              >
                <MapPin className="h-4 w-4 text-accent" />
                Google Maps માં ખોલો
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-border/70 bg-card shadow-[var(--shadow-soft)]">
            <iframe
              title="Vishvas Clinic Map"
              src="https://www.google.com/maps?q=Ramnagar+6,+Kothariya+Chowkdi,+Rajkot,+Gujarat+360002&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[360px] w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 bg-card/60 px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[image:var(--gradient-accent)] text-primary-foreground">
            <Leaf className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <div className="font-display text-sm font-bold text-primary">
              Vishvas Clinic
            </div>
            <div className="text-[11px] text-muted-foreground">
              © 2025 · સર્વ હક્કો સુરક્ષિત
            </div>
          </div>
        </div>
        <a
          href={INSTAGRAM_LINK}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="grid h-10 w-10 place-items-center rounded-full border border-border bg-background text-primary transition hover:bg-primary-soft"
        >
          <Instagram className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-[var(--shadow-glow)] transition hover:scale-105"
    >
      <Phone className="h-6 w-6" />
    </a>
  );
}
