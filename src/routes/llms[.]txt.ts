import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

import { CLINIC } from "@/lib/clinic";
import { siteUrl } from "@/lib/site";

// Plain-text summary for AI assistants (llmstxt.org). Served as a route, not a static file,
// so its links follow the site's domain. Every fact here is also shown on the pages.
function llmsTxt(): string {
  const { address } = CLINIC;
  return `# ${CLINIC.name} (${CLINIC.alternateName}), Rajkot

> Female chiropractor in Rajkot, Gujarat, India, offering non-surgical Bone Setting treatment for spine, joint and nerve pain: no medication, no injections and no surgery.

${CLINIC.doctor} runs ${CLINIC.alternateName} in Rajkot. She has more than 10 years of experience and has treated more than 100 patients. Most patients feel a clear difference within 3 to 5 sessions. The clinic treats adult patients only. The website is in Gujarati. Tagline: "Your Spine, Our Priority".

## Key facts

- Doctor: ${CLINIC.doctor}, chiropractor (female)
- Treatment: Bone Setting, a manual, non-surgical chiropractic technique
- Conditions treated: neck pain, arm pain, back pain, leg pain, knee pain, numbness or tingling in the hands and feet, elbow pain, shoulder pain and sciatica
- Fees: first consultation free; treatment sessions ₹300–₹500 per session, depending on the complexity of the treatment
- Hours: Monday to Saturday 10:00–13:00 and 16:00–21:00; Sunday 10:00–13:00
- Appointments: call or WhatsApp first to book a time; please avoid walking in without an appointment
- Phone and WhatsApp: ${CLINIC.telephone}
- Address: ${address.streetAddress}, ${address.addressLocality}, ${address.addressRegion} ${address.postalCode}, India
- Map: ${CLINIC.map}
- Instagram: ${CLINIC.instagram}

## Pages

- [Home](${siteUrl("/")}): clinic overview, doctor profile, conditions treated, how treatment works, fees, clinic hours, FAQ and contact details
- [Sciatica treatment guide](${siteUrl("/sciatica")}): what sciatica is, its symptoms and causes, the clinic's non-surgical treatment approach and FAQ
`;
}

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: async () =>
        new Response(llmsTxt(), {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        }),
    },
  },
});
