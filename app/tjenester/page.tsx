import Link from "next/link";

export const metadata = {
  title: "Tjenester — Sternblick",
  description:
    "Lederrekruttering, spesialistsøk, psykometrisk testing og rådgivning. Boutique-format. Få oppdrag, høy involvering.",
};

export default function TjenesterPage() {
  return (
    <>
      {/* HERO */}
      <section className="max-w-[1320px] mx-auto px-6 md:px-10 pt-24 md:pt-40 pb-24 md:pb-32">
        <div className="eyebrow flex items-center gap-3 mb-10">
          <span className="w-8 h-px bg-accent" />
          Tjenester
        </div>
        <h1 className="h-display max-w-[18ch]">
          Fire tjenester. <em className="italic text-accent">Én måte å levere på.</em>
        </h1>
        <p className="mt-12 max-w-2xl text-[19px] leading-[1.55] text-ink-dim">
          Hver tjeneste leveres med samme grunnleggende håndverk:
          direkte søk, dyp involvering, psykometrisk presisjon, og
          tett oppfølging etter ansettelsen.
        </p>
      </section>

      {/* CORE SERVICES */}
      <section className="border-t border-line py-32">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-12 gap-10 mb-20">
            <div className="md:col-span-3">
              <div className="eyebrow">01 / Kjerneleveranse</div>
            </div>
            <div className="md:col-span-9">
              <h2 className="h-section">
                Rekruttering, gjennom direkte søk.
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {core.map((s) => (
              <ServiceCard key={s.title} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* ADDITIONAL */}
      <section className="border-t border-line py-32">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-12 gap-10 mb-20">
            <div className="md:col-span-3">
              <div className="eyebrow">02 / Tilleggstjenester</div>
            </div>
            <div className="md:col-span-9">
              <h2 className="h-section">
                Når dere allerede har <em className="italic text-ink-dim">en kandidat.</em>
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {extras.map((s) => (
              <ServiceCard key={s.title} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE PRICE */}
      <section className="border-t border-line py-32">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-12 gap-10">
            <div className="md:col-span-3">
              <div className="eyebrow">03 / Modell</div>
            </div>
            <div className="md:col-span-9">
              <h2 className="h-section mb-12">
                Fastpris, retained, <em className="italic text-ink-dim">eksklusivt.</em>
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded overflow-hidden">
                {model.map((m) => (
                  <div key={m.title} className="bg-bg p-10">
                    <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-faint mb-4">
                      {m.tag}
                    </div>
                    <h3 className="font-serif text-[26px] leading-[1.1] mb-4">
                      {m.title}
                    </h3>
                    <p className="text-sm text-ink-dim leading-relaxed">
                      {m.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line py-32">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 text-center">
          <h2 className="h-section max-w-[20ch] mx-auto">
            Snakk med oss <em className="italic text-accent">før dere starter.</em>
          </h2>
          <p className="mt-8 max-w-xl mx-auto text-ink-dim">
            En time avklarer som regel om vi er rett firma for oppdraget.
            Hvis ikke, kjenner vi sannsynligvis noen som er det.
          </p>
          <Link
            href="/kontakt"
            className="inline-block mt-12 font-mono text-[11px] tracking-[0.25em] uppercase text-bg bg-ink rounded-full px-8 py-4 hover:bg-accent transition-colors"
          >
            Ta kontakt
          </Link>
        </div>
      </section>
    </>
  );
}

function ServiceCard({
  title,
  body,
  bullets,
  fit,
}: {
  title: string;
  body: string;
  bullets: string[];
  fit: string;
}) {
  return (
    <article className="border-t border-line pt-10">
      <h3 className="h-feature mb-6">{title}</h3>
      <p className="text-ink-dim leading-relaxed mb-8 text-[15px]">{body}</p>
      <ul className="space-y-3 text-sm text-ink-dim mb-8">
        {bullets.map((b) => (
          <li key={b} className="flex items-start gap-3">
            <span className="text-accent mt-0.5">→</span>
            {b}
          </li>
        ))}
      </ul>
      <div className="pt-6 border-t border-line">
        <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-faint mb-2">
          Egnet for
        </div>
        <p className="text-sm text-ink">{fit}</p>
      </div>
    </article>
  );
}

const core = [
  {
    title: "Lederrekruttering",
    body: "Direkte søk etter ledere på alle nivåer — fra førstegangsleder til CEO og styreleder. Vi jobber retained og tar én rolle om gangen for hver kunde, slik at oppmerksomheten er reell.",
    bullets: [
      "Definert rolleprofil før søket starter",
      "Direkte kontakt med passive kandidater",
      "Strukturert intervju og psykometrisk vurdering",
      "Oppfølging i månedene etter tiltredelse",
    ],
    fit: "SMB-er som skal hire en kritisk leder, eller scale-ups på vei inn i ny fase.",
  },
  {
    title: "Spesialistsøk",
    body: "Erfarne fagpersoner i kritiske roller. Software-arkitekter, fagledere, senior konsulenter, ingeniører. Vi finner de som ikke svarer på utlysninger.",
    bullets: [
      "Kartlegging av relevante miljøer i Norge og internasjonalt",
      "Direkte kontakt via henvisninger",
      "Tekniske avklaringer der det er nødvendig",
      "Vurdering mot teamets eksisterende dynamikk",
    ],
    fit: "Selskaper med kritiske spesialistroller hvor markedet er smalt.",
  },
];

const extras = [
  {
    title: "Testing as a service",
    body: "Når dere har en finalist eller intern kandidat, og vil ha en uavhengig psykometrisk vurdering. Vi tester, tolker, og leverer strukturert tilbakemelding — uten å være involvert i øvrig prosess.",
    bullets: [
      "Validerte testverktøy mot rolleprofil",
      "Tilbakemelding både til kandidat og oppdragsgiver",
      "Diskusjon av blindsoner og potensielle risikoer",
      "Anbefaling — men aldri en endelig dom",
    ],
    fit: "Interne kandidater, finalister i andre prosesser, eller andregrads-vurderinger.",
  },
  {
    title: "Rådgivning i prosesser",
    body: "Strukturering av interne ansettelsesløp, intervjudesign, og opplæring i kandidatvurdering. For HR-team og ledergrupper som vil heve kvaliteten på egne prosesser.",
    bullets: [
      "Workshop på rolleprofiler og kravspesifikasjoner",
      "Design av intervjustruktur og scoring",
      "Trening i å lese psykometriske rapporter",
      "Sparring underveis i konkrete prosesser",
    ],
    fit: "Vekstselskaper som ansetter mye selv og vil bygge intern kapasitet.",
  },
];

const model = [
  {
    tag: "Pris",
    title: "Fastpris.",
    body: "Avtalt sum før prosessen starter. Ingen overraskelser, ingen timeoppsamling, ingen prosent av lønn. Du vet hva du betaler før du sier ja.",
  },
  {
    tag: "Prinsipp",
    title: "Retained.",
    body: "Vi tar honorar for arbeidet — ikke for resultatet. Det betyr at vi kan si nei til å presse en svak kandidat over målstreken bare for å få betalt.",
  },
  {
    tag: "Praksis",
    title: "Eksklusivitet.",
    body: "Vi tar én rolle av gangen per kunde. Du får senior involvering hele veien, ikke en konsulent som jongleer åtte saker parallelt.",
  },
  {
    tag: "Garanti",
    title: "Erstatning.",
    body: "Hvis kandidaten slutter innen avtalt periode, gjør vi prosessen på nytt uten ekstra honorar. Det skjer sjelden — metoden peker mot langsiktige matcher.",
  },
];
