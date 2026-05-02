import Image from "next/image";
import PsychChart from "@/components/PsychChart";

export const metadata = {
  title: "Metode — Sternblick",
  description:
    "Slik jobber Sternblick: direkte søk, psykometrisk testing, og tett oppfølging fra første samtale til langsiktig match.",
};

export default function MetodePage() {
  return (
    <>
      {/* HERO */}
      <section className="max-w-[1320px] mx-auto px-6 md:px-10 pt-24 md:pt-40 pb-24 md:pb-32">
        <div className="eyebrow flex items-center gap-3 mb-10">
          <span className="w-8 h-px bg-accent" />
          Metode
        </div>
        <h1 className="h-display max-w-[18ch]">
          Et metodisk grep <em className="italic text-accent">mot tilfeldigheter.</em>
        </h1>
        <p className="mt-12 max-w-2xl text-[19px] leading-[1.55] text-ink-dim">
          En feilansettelse på ledernivå koster typisk 1–3 årslønner —
          før du regner inn tap av momentum og kulturell drift. Sternblick
          er bygget rundt én grunnsetning: at presisjon er billigere enn fart.
        </p>
      </section>

      {/* COST-OF-MISHIRE BAND */}
      <section className="border-t border-line py-20">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 grid md:grid-cols-3 gap-10">
          <div>
            <div className="font-serif text-[clamp(48px,6vw,96px)] leading-none text-accent">
              30%
            </div>
            <p className="mt-4 text-sm text-ink-dim leading-relaxed">
              av nyansettelser i lederroller forlater stillingen innen
              18 måneder, ifølge bransjestatistikk.
            </p>
          </div>
          <div>
            <div className="font-serif text-[clamp(48px,6vw,96px)] leading-none text-accent">
              1–3x
            </div>
            <p className="mt-4 text-sm text-ink-dim leading-relaxed">
              årslønnen er typisk total kostnad ved feilansettelse,
              inkludert opplæring, tap av produktivitet og rekommandering.
            </p>
          </div>
          <div>
            <div className="font-serif text-[clamp(48px,6vw,96px)] leading-none text-accent">
              ~45
            </div>
            <p className="mt-4 text-sm text-ink-dim leading-relaxed">
              oppdrag i året. Vi tar bevisst færre saker enn vi kunne,
              for å gi hver enkelt nok tid og oppmerksomhet.
            </p>
          </div>
        </div>
      </section>

      {/* THE FIVE STEPS */}
      <section className="border-t border-line py-32">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-12 gap-10 mb-20">
            <div className="md:col-span-3">
              <div className="eyebrow">Prosess</div>
            </div>
            <div className="md:col-span-9">
              <h2 className="h-section">
                Fem steg.
                <br />
                <em className="italic text-ink-dim">Ingen snarveier.</em>
              </h2>
            </div>
          </div>

          <div className="space-y-px">
            {fullSteps.map((s, i) => (
              <div
                key={s.title}
                className="grid md:grid-cols-12 gap-10 border-t border-line py-16"
              >
                <div className="md:col-span-3">
                  <div className="font-serif text-[88px] leading-none text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                </div>
                <div className="md:col-span-6">
                  <h3 className="h-feature mb-6">{s.title}</h3>
                  <p className="text-ink-dim leading-relaxed text-[15px]">
                    {s.body}
                  </p>
                </div>
                <div className="md:col-span-3">
                  <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-faint mb-3">
                    Tar typisk
                  </div>
                  <div className="font-serif text-[24px] leading-none">
                    {s.duration}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PSYCHOMETRIC DEEP-DIVE */}
      <section className="border-t border-line py-32">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-12 gap-10 mb-20">
            <div className="md:col-span-3">
              <div className="eyebrow">Psykometri</div>
            </div>
            <div className="md:col-span-9">
              <h2 className="h-section">
                Kompromissløst <em className="italic text-ink-dim">rasjonell</em>
                <br />
                utvelgelse.
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-7">
              <div className="relative aspect-[3/2] overflow-hidden rounded-lg border border-line bg-elev">
                <Image
                  src="/images/hogan-assessment.webp"
                  alt="Vidar Fredriksen gjennomgår en Hogan-vurdering med en kandidat"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 60vw"
                />
              </div>
              <p className="mt-6 text-xs text-ink-faint font-mono tracking-wider uppercase text-center">
                Hogan Assessment · HPI · HDS · MVPI
              </p>
            </div>
            <div className="md:col-span-5">
              <h3 className="h-feature mb-6">
                Vi prøver ikke bare å finne den rette. Vi prøver å predikere.
              </h3>
              <p className="text-ink-dim leading-relaxed mb-6">
                Vi prøver ikke bare å finne den rette kandidaten. Vi prøver
                å predikere hvordan personen vil prestere i rollen — og om
                hun vil trives i kulturen deres.
              </p>
              <p className="text-ink-dim leading-relaxed mb-6">
                Sternblick jobber med Hogan Assessments — bransjens mest
                forskningsbaserte verktøy for å måle arbeidsstil, motivasjon,
                kognitive mønstre og verdier. Vi sammenligner kandidatprofil
                mot rolleprofil og synliggjør hvor det er styrker, hvor det
                er gap, og hvor det er risiko.
              </p>
              <p className="text-ink-dim leading-relaxed mb-6">
                <span className="text-ink">HDS — det Hogan kaller "the dark side"</span>
                {" "}— viser hva som dukker opp under stress. Der ligger
                de fleste feilansettelser. Det er der psykometri tjener sin pris.
              </p>
              <ul className="space-y-3 text-sm text-ink-dim">
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-0.5">→</span>
                  Profilanalyse mot definert rolleprofil
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-0.5">→</span>
                  Identifisering av blindsoner og motivasjonsdrivere
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-0.5">→</span>
                  Strukturert tilbakemelding til både kunde og kandidat
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-0.5">→</span>
                  Beslutningsstøtte — ikke beslutningsersatte
                </li>
              </ul>
            </div>
          </div>

          {/* Radar chart as visual companion */}
          <div className="mt-32 grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-5">
              <div className="eyebrow mb-6">Slik leser vi resultatene</div>
              <h3 className="h-feature mb-6">
                Profil mot rolle. <em className="italic text-ink-dim">Visualisert.</em>
              </h3>
              <p className="text-ink-dim leading-relaxed">
                Hver kandidat blir sammenlignet mot en definert rolleprofil
                på åtte dimensjoner. Avvik er ikke nødvendigvis dårlig —
                men det er en samtale som må tas, åpent, før beslutning.
              </p>
            </div>
            <div className="md:col-span-7">
              <div className="bg-elev border border-line rounded-lg p-8 md:p-12">
                <PsychChart />
              </div>
              <p className="mt-6 text-xs text-ink-faint font-mono tracking-wider uppercase text-center">
                Eksempel · Lederrolle, energisektor · Anonymisert
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="border-t border-line py-32">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-12 gap-10 mb-20">
            <div className="md:col-span-3">
              <div className="eyebrow">Prinsipper</div>
            </div>
            <div className="md:col-span-9">
              <h2 className="h-section">
                Det vi <em className="italic text-ink-dim">aldri</em> gjør.
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-line border border-line rounded">
            {principles.map((p) => (
              <div key={p.title} className="bg-bg p-10">
                <h3 className="h-feature mb-4">{p.title}</h3>
                <p className="text-sm text-ink-dim leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

const fullSteps = [
  {
    title: "Definisjonsfasen",
    body: "Vi bruker tid på å forstå rollen som den faktisk er, ikke som den er beskrevet. Hva har gått galt med tidligere ansettelser i denne rollen? Hvilken person blir værende? Hva er det egentlige målet det første året? Vi lager en rolleprofil — kompetanse, atferd, verdier, kontekst — som blir grunnlaget for resten av prosessen.",
    duration: "1–2 uker",
  },
  {
    title: "Direkte søk",
    body: "Vi jobber gjennom egne nettverk, henvisninger, og målrettet kartlegging i bransjen. Vi tar kontakt direkte med passive kandidater — folk som ikke leter, men som er rett. Det betyr lange førstesamtaler, ikke utlysninger og massehenvendelser.",
    duration: "3–6 uker",
  },
  {
    title: "Dybdeintervju",
    body: "Vi intervjuer kandidater grundig før noen presenteres for kunde. Vi tester historier, sjekker referanser uformelt, og lar samtalen ta tid. Du møter ikke seks finalister — du møter to eller tre som er gjennomdrøftet.",
    duration: "2–4 uker",
  },
  {
    title: "Psykometrisk vurdering",
    body: "Validert testverktøy mot rolleprofilen som ble definert i steg 1. Vi går gjennom resultatene med kandidaten, og deretter strukturert med kunden. Tester avdekker det som intervjuet ofte ikke når.",
    duration: "1 uke",
  },
  {
    title: "Beslutning og oppfølging",
    body: "Vi er til stede når kandidat og kunde møtes. Etter ansettelse holder vi kontakten i de første månedene — for å fange opp glipp, justere forventninger, og sørge for at matchen faktisk holder.",
    duration: "Løpende",
  },
];

const principles = [
  {
    title: "Vi tar ikke flere oppdrag enn vi kan løse godt.",
    body: "Boutique er ikke markedsføring — det er en kapasitetsregel. Når vi er fulle, sier vi det. Vi henviser heller enn å overlove.",
  },
  {
    title: "Vi presenterer ikke svake kandidater for å fylle en short-list.",
    body: "To gode er bedre enn fem middelmådige. Hvis vi ikke har funnet rett person ennå, sier vi det. Du betaler ikke for støy.",
  },
  {
    title: "Vi presser ingen kandidat inn i en rolle som ikke passer.",
    body: "Closing er ikke vårt mål. Langsiktig match er. Hvis kandidaten er i tvil, hjelper vi henne å tenke gjennom — også når det betyr nei.",
  },
  {
    title: "Vi rapporterer det vi faktisk ser.",
    body: "Også når det er ubehagelig. Det er den eneste måten å bygge tillit som varer lenger enn én ansettelse.",
  },
];
