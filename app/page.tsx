import Link from "next/link";
import Image from "next/image";
import HeroCinematic from "@/components/HeroCinematic";

export default function Home() {
  return (
    <>
      <HeroCinematic />

      {/* MANIFEST */}
      <section className="border-t border-line py-32">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-12 gap-10">
            <div className="md:col-span-3">
              <div className="eyebrow">01 / Manifest</div>
            </div>
            <div className="md:col-span-9">
              <p className="font-serif text-[clamp(28px,3.4vw,46px)] leading-[1.2] text-ink reveal-on-scroll">
                De beste kandidatene søker ikke jobb. De er allerede et sted.
                De gjør noe meningsfullt. De er tålmodige.
                <span className="text-ink-dim">
                  {" "}
                  Det er den samme tålmodigheten vi bruker for å nå dem —
                  uten å selge, uten å presse. Noen ganger over måneder.
                </span>
              </p>

              <p className="mt-10 font-serif text-[clamp(22px,2.6vw,34px)] leading-[1.2] text-ink reveal-on-scroll">
                Vi tar ikke snarveier.{" "}
                <em className="italic text-accent">Vi leverer uten kompromiss.</em>
              </p>

              <p className="mt-12 font-serif italic text-[20px] text-ink-dim max-w-2xl">
                "Gentle persistence" — sitatet fra en kandidat som hadde
                avvist dusinvis av andre firmaer, og som beskrev hvorfor
                han til slutt sa ja til oss.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ATMOSPHERIC BREAK */}
      <section className="border-t border-line">
        <div className="relative w-full aspect-[16/10] md:aspect-[21/9] overflow-hidden bg-bg">
          <Image
            src="/images/atmosphere-elephant.webp"
            alt="Sternblick-kontoret — designdetaljer og utsikt"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg/50 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-6 md:left-10 right-6 md:right-10 flex items-end justify-between gap-6">
            <p className="font-serif italic text-[clamp(20px,2.4vw,32px)] leading-tight max-w-md text-ink">
              "Vi tar oss tid. Det er der presisjon kommer fra."
            </p>
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-dim hidden md:block">
              Egersund Forum
            </span>
          </div>
        </div>
      </section>

      {/* METHOD PREVIEW */}
      <section className="border-t border-line py-32">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-12 gap-10 mb-20">
            <div className="md:col-span-3">
              <div className="eyebrow">02 / Metoden</div>
            </div>
            <div className="md:col-span-9">
              <h2 className="h-section">
                Fem grep som <em className="italic text-ink-dim">reduserer feilansettelser.</em>
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-12 gap-y-px md:gap-10">
            {steps.map((s, i) => (
              <div
                key={s.title}
                className="md:col-span-6 lg:col-span-4 border-t border-line pt-8 pb-10"
              >
                <div className="font-mono text-[10px] tracking-[0.2em] text-ink-faint mb-4">
                  Steg {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="h-feature mb-4">{s.title}</h3>
                <p className="text-sm text-ink-dim leading-relaxed">
                  {s.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link
              href="/metode"
              className="inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase text-ink hover:text-accent transition-colors"
            >
              Hele metoden <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="border-t border-line py-32">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-12 gap-10 mb-20">
            <div className="md:col-span-3">
              <div className="eyebrow">03 / Tjenester</div>
            </div>
            <div className="md:col-span-9">
              <h2 className="h-section">
                Det vi gjør. <em className="italic text-ink-dim">Og det vi ikke gjør.</em>
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-line border border-line rounded">
            {services.map((s) => (
              <div key={s.title} className="bg-bg p-10 hover:bg-elev transition-colors">
                <div className="font-mono text-[10px] tracking-[0.2em] text-accent mb-6">
                  {s.tag}
                </div>
                <h3 className="h-feature mb-4">{s.title}</h3>
                <p className="text-sm text-ink-dim leading-relaxed">
                  {s.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 max-w-2xl">
            <p className="text-ink-dim text-base leading-relaxed">
              <span className="text-ink">Det vi ikke gjør:</span> volumrekruttering,
              vikarformidling, jobbportaler. Vi tar én ting alvorlig — å
              finne den ene riktige.
            </p>
          </div>
        </div>
      </section>

      {/* SECTORS */}
      <section className="border-t border-line py-32">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-12 gap-10">
            <div className="md:col-span-3">
              <div className="eyebrow">04 / Sektorer</div>
            </div>
            <div className="md:col-span-9">
              <h2 className="h-section mb-10">
                Bransjeuavhengig.
                <br />
                <em className="italic text-ink-dim">Med tyngde der det teller.</em>
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4">
                {sectors.map((s) => (
                  <div
                    key={s}
                    className="font-serif text-[24px] leading-tight"
                  >
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line py-40">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 text-center">
          <div className="eyebrow flex items-center justify-center gap-3 mb-10">
            <span className="w-8 h-px bg-accent" />
            Et oppdrag i tankene?
            <span className="w-8 h-px bg-accent" />
          </div>
          <h2 className="h-display mx-auto max-w-[16ch]">
            La oss <em className="italic text-accent">snakke.</em>
          </h2>
          <p className="mt-12 max-w-xl mx-auto text-ink-dim">
            Vi tar en uforpliktende samtale før noe skrives. Hvis vi ikke
            er rett match, sier vi det første time.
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

const steps = [
  {
    title: "Forstå rollen, ikke bare beskrive den",
    body: "Vi starter med en grundig samtale med oppdragsgiver. Hva er rollen egentlig? Hva har gått galt før? Hvilken type menneske blir værende?",
  },
  {
    title: "Direkte søk i passive miljøer",
    body: "De beste kandidatene er ikke aktive på jobbmarkedet. Vi finner dem gjennom nettverk, henvisninger og målrettet kartlegging.",
  },
  {
    title: "Psykometrisk testing som standard",
    body: "Vi bruker validert testverktøy til å avdekke arbeidsstil, motivasjon og potensielle blindsoner. Tester forklarer hvorfor — ikke bare hva.",
  },
  {
    title: "Tett involvering i alle møter",
    body: "Vi er til stede i samtalene mellom kandidat og kunde. Vi tolker, justerer, og holder retning. Du står ikke alene.",
  },
  {
    title: "Match for fem år, ikke fem måneder",
    body: "Suksess er at kandidaten fortsatt er der etter et par år. Hver kandidat vi presenterer er valgt med det blikket.",
  },
];

const services = [
  {
    tag: "Hovedtjeneste",
    title: "Lederrekruttering",
    body: "Direkte søk etter ledere på alle nivåer — fra førstegangsleder til CEO. Vi jobber retained, ikke på provisjon, og tar én rolle om gangen for hver kunde.",
  },
  {
    tag: "Hovedtjeneste",
    title: "Spesialistsøk",
    body: "Erfarne fagpersoner i kritiske roller. Software-arkitekter, fagledere, senior konsulenter. Vi finner de som ikke er på markedet.",
  },
  {
    tag: "Tilleggstjeneste",
    title: "Psykometrisk testing og evaluering",
    body: "Vi tester kandidater fra egne prosesser, men også på oppdrag — når dere har en finalist eller intern kandidat, og vil ha en uavhengig vurdering.",
  },
  {
    tag: "Tilleggstjeneste",
    title: "Rådgivning i prosesser",
    body: "Strukturering av interne ansettelsesløp, intervjudesign, og opplæring i kandidatvurdering. For HR-team som vil heve kvaliteten på egne prosesser.",
  },
];

const sectors = [
  "IT & software",
  "Energi",
  "Maritim",
  "Akvakultur",
  "Green-tech",
  "Industri",
];
