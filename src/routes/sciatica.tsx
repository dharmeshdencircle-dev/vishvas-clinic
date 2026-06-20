import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { Phone, MessageCircle, MapPin, CheckCircle2, Activity, Bone, Footprints, Sparkles } from "lucide-react";

const URL = "https://vishvas-clinic.lovable.app/sciatica";
const TITLE = "Sciatica Treatment in Rajkot | સાઈટિકાની સારવાર";
const DESC =
  "રાજકોટમાં દવા, ઈન્જેક્શન કે ઓપરેશન વગર સાઈટિકાની સારવાર. Dr. Khushali's Spine Clinic ખાતે Bone Setting પદ્ધતિથી પગ-કમરના દુખાવાથી કાયમી રાહત.";

export const Route = createFileRoute("/sciatica")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: URL },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          name: TITLE,
          description: DESC,
          url: URL,
          inLanguage: ["gu", "en"],
          about: {
            "@type": "MedicalCondition",
            name: "Sciatica",
            alternateName: "સાઈટિકા",
            possibleTreatment: {
              "@type": "MedicalTherapy",
              name: "Bone Setting (Non-surgical Chiropractic Care)",
            },
          },
          mainEntityOfPage: URL,
          publisher: {
            "@type": "Physician",
            name: "Dr. Khushali's Spine Clinic",
            url: "https://vishvas-clinic.lovable.app/",
            telephone: "+91-96628-77200",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Vishvas Clinic, Ramnagar 6, near Akshar Day School, Kothariya Chowkdi",
              addressLocality: "Rajkot",
              addressRegion: "Gujarat",
              postalCode: "360002",
              addressCountry: "IN",
            },
          },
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
              name: "સાઈટિકા શું છે?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "સાઈટિકા એ કમરથી શરૂ થઈ પગ સુધી ઉતરતો દુખાવો છે, જે sciatic nerve પર દબાણ આવવાથી થાય છે.",
              },
            },
            {
              "@type": "Question",
              name: "શું સાઈટિકાની સારવાર ઓપરેશન વગર શક્ય છે?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "હા. Dr. Khushali's Spine Clinic ખાતે Bone Setting પદ્ધતિ દ્વારા દવા, ઈન્જેક્શન કે ઓપરેશન વગર સાઈટિકાની કાયમી રાહત આપવામાં આવે છે.",
              },
            },
            {
              "@type": "Question",
              name: "રાજકોટમાં સાઈટિકા ડોક્ટર ક્યાં મળશે?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Vishvas Clinic, Ramnagar 6, Kothariya Chowkdi, Rajkot ખાતે ડૉ. ખુશાલી પટેલ સાઈટિકાની સારવાર આપે છે. ફોન: +91-96628-77200.",
              },
            },
          ],
        }),
      },
    ],
  }),
  component: SciaticaPage,
});

const symptoms = [
  "કમરથી પગ સુધી ઉતરતો તીવ્ર દુખાવો",
  "પગ કે પંજામાં ખાલી ચડવી / ઝણઝણાટ",
  "પગના સ્નાયુઓની નબળાઈ",
  "બેસ્યા-ઊભા થતી વખતે દુખાવો વધવો",
  "લાંબું ચાલવામાં તકલીફ",
  "રાત્રે ઊંઘમાં ખલેલ પહોંચતો દુખાવો",
];

const causes = [
  "Slipped Disc / Herniated Disc",
  "કરોડરજ્જુનું misalignment",
  "લાંબા સમય સુધી ખોટી મુદ્રામાં બેસવું",
  "ભારે વજન ઊંચકવાથી થયેલ ઈજા",
  "ઉંમર સાથે થતું disc degeneration",
];

const steps = [
  { title: "ચોક્કસ નિદાન", desc: "દુખાવાનું ખરું મૂળ શોધવા માટે વિગતવાર physical assessment." },
  { title: "Bone Setting Therapy", desc: "દવા, ઈન્જેક્શન કે ઓપરેશન વગર manual adjustment દ્વારા nerve પરનું દબાણ દૂર કરવું." },
  { title: "Posture & Lifestyle ગાઇડન્સ", desc: "ઘરે કરી શકાય તેવા exercise અને બેસવાની સાચી રીત શીખવવી." },
  { title: "Follow-up & Recovery", desc: "દુખાવો પાછો ન આવે તે માટે માર્ગદર્શન અને જરૂર પડે ત્યારે ટૂંકા follow-up sessions." },
];

function SciaticaPage() {
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    document.documentElement.classList.toggle("dark", saved === "dark");
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link to="/" className="font-display text-sm font-bold text-foreground sm:text-base">
            ← Dr. Khushali's Spine Clinic
          </Link>
          <a
            href="tel:+919662877200"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground sm:text-sm"
          >
            <Phone className="h-3.5 w-3.5" /> Call
          </a>
        </div>
      </header>

      <main>
        <section className="spine-bg relative overflow-hidden border-b border-border/40">
          <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-20">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-card/70 px-4 py-1.5 text-[11px] font-semibold text-primary sm:text-xs">
              <Sparkles className="h-3.5 w-3.5" /> Sciatica Treatment in Rajkot
            </span>
            <h1 className="mt-6 font-display text-3xl font-extrabold leading-[1.2] text-foreground sm:text-5xl">
              સાઈટિકાની સારવાર —{" "}
              <span className="text-primary">દવા, ઈન્જેક્શન કે ઓપરેશન વગર</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              રાજકોટની વિશ્વાસપાત્ર મહિલા કાઇરોપ્રેક્ટર ડૉ. ખુશાલી પટેલ દ્વારા
              Bone Setting પદ્ધતિથી પગ-કમરના દુખાવાથી કાયમી રાહત.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="https://wa.me/919662877200?text=Hello%2C%20I%20want%20appointment%20for%20sciatica%20treatment"
                target="_blank"
                rel="noreferrer"
                className="pulse-ring inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" /> Book Appointment
              </a>
              <a
                href="tel:+919662877200"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-transparent px-7 py-3.5 text-base font-semibold text-white sm:w-auto"
              >
                <Phone className="h-5 w-5" /> +91 96628 77200
              </a>
            </div>
          </div>
        </section>

        <section className="border-b border-border/40">
          <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              સાઈટિકા શું છે?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              સાઈટિકા (Sciatica) એ કોઈ રોગ નથી — એ એક{" "}
              <strong className="text-foreground">લક્ષણ</strong> છે જે ત્યારે
              થાય છે જ્યારે કરોડરજ્જુની નીચેના ભાગમાંથી પગ સુધી જતી{" "}
              <strong className="text-foreground">Sciatic Nerve</strong> પર
              દબાણ આવે છે. પરિણામે કમરથી શરૂ થઈ નિતંબ અને એક પગ સુધી ઉતરતો તીવ્ર
              દુખાવો, ખાલી ચડવી અને નબળાઈ અનુભવાય છે.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              ઘણા લોકો વર્ષો સુધી દવાઓ અને પેઇન કિલર પર નભે છે, પણ ખરી રાહત
              ત્યારે જ મળે છે જ્યારે nerve પરનું મૂળ દબાણ દૂર થાય —{" "}
              <strong className="text-foreground">Bone Setting</strong> પદ્ધતિ
              બરાબર એ જ કરે છે.
            </p>
          </div>
        </section>

        <section className="border-b border-border/40 bg-card/30">
          <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              સાઈટિકાના સામાન્ય લક્ષણો
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {symptoms.map((s) => (
                <li
                  key={s}
                  className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm text-foreground sm:text-base">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-b border-border/40">
          <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              સાઈટિકાના મુખ્ય કારણો
            </h2>
            <ul className="mt-6 space-y-3">
              {causes.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
                >
                  <Bone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm text-foreground sm:text-base">{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-b border-border/40 bg-card/30">
          <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              અમારી સારવાર પદ્ધતિ — Non-Surgical Bone Setting
            </h2>
            <p className="mt-3 text-base text-muted-foreground sm:text-lg">
              કોઈ દવા નહીં · કોઈ ઈન્જેક્શન નહીં · કોઈ ઓપરેશન નહીં.
            </p>
            <ol className="mt-8 space-y-5">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className="flex gap-4 rounded-2xl border border-border bg-card p-5"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-base font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-foreground">
                      {s.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {s.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-b border-border/40">
          <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              શા માટે Dr. Khushali's Spine Clinic?
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "રાજકોટની વિશ્વાસપાત્ર મહિલા કાઇરોપ્રેક્ટર",
                "૧૦+ વર્ષનો અનુભવ",
                "હજારો દર્દીઓને કાયમી રાહત",
                "Bone Setting નિષ્ણાત",
                "Non-surgical · Drug-free સારવાર",
                "પારદર્શક ફી · પ્રથમ Consultation ₹150",
              ].map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
                >
                  <Activity className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm text-foreground sm:text-base">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-b border-border/40 bg-card/30">
          <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              વારંવાર પૂછાતા પ્રશ્નો
            </h2>
            <div className="mt-6 space-y-4">
              <Faq
                q="શું સાઈટિકા કાયમ માટે મટી શકે છે?"
                a="હા. યોગ્ય Bone Setting સારવાર અને posture સુધારણા સાથે મોટાભાગના દર્દીઓને કાયમી રાહત મળે છે."
              />
              <Faq
                q="કેટલા sessions જરૂરી પડે?"
                a="દુખાવાની તીવ્રતા પ્રમાણે સામાન્ય રીતે થોડા sessions પૂરતા હોય છે. પ્રથમ assessment પછી ચોક્કસ યોજના આપવામાં આવે છે."
              />
              <Faq
                q="શું સારવાર દરમિયાન દુખાવો થાય?"
                a="ના. Bone Setting એ સલામત manual technique છે; મોટાભાગના દર્દીઓ પહેલા session પછી જ રાહત અનુભવે છે."
              />
              <Faq
                q="ક્લિનિક ક્યાં આવેલું છે?"
                a="Vishvas Clinic, Ramnagar 6, Akshar Day School પાસે, Kothariya Chowkdi, Rajkot — 360002."
              />
            </div>
          </div>
        </section>

        <section className="border-b border-border/40">
          <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
            <Footprints className="mx-auto h-10 w-10 text-primary" />
            <h2 className="mt-4 font-display text-2xl font-bold text-foreground sm:text-3xl">
              આજે જ સાઈટિકાથી મુક્તિ તરફ પ્રથમ પગલું ભરો
            </h2>
            <p className="mt-3 text-base text-muted-foreground sm:text-lg">
              Appointment માટે હમણાં જ સંપર્ક કરો.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="https://wa.me/919662877200?text=Hello%2C%20I%20want%20appointment%20for%20sciatica%20treatment"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" /> WhatsApp Booking
              </a>
              <a
                href="https://maps.app.goo.gl/ZttyqMB9EEZNJdxz7"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-base font-semibold text-white sm:w-auto"
              >
                <MapPin className="h-5 w-5" /> View on Map
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60 bg-background">
        <div className="mx-auto max-w-6xl px-4 py-8 text-center text-xs text-muted-foreground sm:px-6 flex flex-col gap-2 items-center justify-center">
          <div>
            © {new Date().getFullYear()} Dr. Khushali's Spine Clinic, Rajkot.{" "}
            <Link to="/" className="text-primary hover:underline">
              Home
            </Link>
          </div>
          <div className="text-[11px] tracking-wide text-muted-foreground/80">
            This site is developed using AI by Dr. Khushali
          </div>
        </div>
      </footer>
    </div>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  return (
    <details className="group rounded-xl border border-border bg-card p-4">
      <summary className="cursor-pointer list-none font-display text-base font-semibold text-foreground sm:text-lg">
        {q}
      </summary>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
        {a}
      </p>
    </details>
  );
}
