import Image from "next/image";

export const metadata = {
  title: "Om oss — Sternblick",
  description:
    "Sternblick ble etablert i 2014 som et boutique headhuntingmiljø. Vi er et lite team med høy senior involvering — i Stavanger og Egersund.",
};

export default function OmOssPage() {
  return (
    <>
      {/* HERO */}
      <section className="max-w-[1320px] mx-auto px-6 md:px-10 pt-24 md:pt-40 pb-24 md:pb-32">
        <div className="eyebrow flex items-center gap-3 mb-10">
          <span className="w-8 h-px bg-accent" />
          Om oss
        </div>
        <h1 className="h-display max-w-[18ch]">
          Et lite hus.
          <br />
          <em className="italic text-accent">Med vid utsikt.</em>
        </h1>
        <p className="mt-12 max-w-2xl text-[19px] leading-[1.55] text-ink-dim">
          Sternblick ble etablert i 2014 som et bevisst lite headhuntingmiljø.
          Vi har holdt formatet siden den gang. Det er ikke en fase. Det er
          en arkitektur — fordi det er den som lar oss levere det vi lover.
        </p>
      </section>

      {/* STORY */}
      <section className="border-t border-line py-32">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-12 gap-10">
            <div className="md:col-span-3">
              <div className="eyebrow">01 / Historien</div>
            </div>
            <div className="md:col-span-9">
              <h2 className="h-section mb-12">
                Boutique <em className="italic text-ink-dim">av valg, ikke av nød.</em>
              </h2>
              <div className="space-y-8 text-[17px] leading-[1.6] text-ink-dim max-w-3xl">
                <p>
                  Sternblick ble etablert i 2014 av Vidar Fredriksen, etter
                  flere år i større rekrutteringshus. Erkjennelsen var enkel:
                  presisjon krever tid, og tid krever færre samtidige oppdrag.
                </p>
                <p>
                  Vi har holdt teamet bevisst lite siden den gang. Det betyr
                  at den du møter i salgsmøtet, er den du jobber med gjennom
                  hele prosessen. Ingen overlevering til en konsulent du ikke
                  har snakket med. Ingen jongleering av åtte saker parallelt.
                </p>
                <p>
                  I dag jobber vi fra to kontorer — Stavanger og Egersund — og
                  tar oppdrag i hele Norge, samt regelmessig i Sverige og
                  Tyskland. Sektorene varierer, men metoden er den samme.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OFFICE ATMOSPHERE */}
      <section className="border-t border-line">
        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-bg">
          <Image
            src="/images/office-window.webp"
            alt="Sternblick-kontoret med utsikt over Egersund"
            fill
            className="object-cover"
            sizes="100vw"
            priority={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg/40 via-transparent to-bg/20 mix-blend-multiply" />
        </div>
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-8 flex justify-end">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-faint">
            Kontoret · Egersund Forum
          </p>
        </div>
      </section>

      {/* GENTLE PERSISTENCE */}
      <section className="border-t border-line py-32 bg-elev">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="eyebrow flex items-center justify-center gap-3 mb-10">
              <span className="w-8 h-px bg-accent" />
              Et begrep
              <span className="w-8 h-px bg-accent" />
            </div>
            <p className="font-serif text-[clamp(32px,4.5vw,64px)] leading-[1.1] italic">
              "Gentle persistence."
            </p>
            <p className="mt-12 text-[17px] text-ink-dim leading-[1.6] max-w-2xl mx-auto">
              En kandidat som hadde takket nei til dusinvis av andre firmaer,
              ble spurt om hvorfor han til slutt sa ja til oss. Han fant fram
              dette uttrykket. Det har siden blitt vår uoffisielle metodebok.
            </p>
            <p className="mt-8 text-[15px] text-ink-faint max-w-2xl mx-auto">
              Vi presser ikke. Vi forsvinner heller ikke. Vi holder kontakten
              over måneder, av og til år, fordi de rette folkene sjelden er
              klare når du tilfeldigvis trenger dem.
            </p>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="border-t border-line py-32">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-12 gap-10 mb-20">
            <div className="md:col-span-3">
              <div className="eyebrow">02 / Mannen bak</div>
            </div>
            <div className="md:col-span-9">
              <h2 className="h-section">
                Én partner. <em className="italic text-ink-dim">Lang erfaring.</em>
              </h2>
              <p className="mt-8 max-w-2xl text-ink-dim text-[15px] leading-relaxed">
                Sternblick drives av én partner. Den du møter i salgsmøtet,
                er den som gjør jobben — fra første samtale til oppfølging
                etter ansettelse. Ingen overlevering. Ingen mellomledd.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-12 gap-12">
            <article className="md:col-span-7 border-t border-line pt-10">
              <div className="aspect-[4/3] bg-card border border-line rounded relative overflow-hidden">
                <Image
                  src="/images/vidar-couch.webp"
                  alt="Vidar Fredriksen på Sternblick-kontoret"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 60vw"
                  priority
                />
              </div>
            </article>
            <div className="md:col-span-5 md:pt-10">
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-accent mb-3">
                Daglig leder · Eier
              </div>
              <h3 className="h-feature mb-3">Vidar Fredriksen</h3>
              <div className="font-mono text-[11px] tracking-[0.1em] text-ink-faint mb-8">
                Egersund &amp; Stavanger · +47 913 10 683
              </div>
              <div className="space-y-5 text-ink-dim leading-relaxed text-[15px]">
                <p>
                  Etablerte Sternblick i 2014 etter flere år i større
                  rekrutteringsmiljøer. Driver i dag selskapet alene —
                  med kontorer i både Egersund og Stavanger.
                </p>
                <p>
                  Sertifisert i flere psykometriske verktøy og driver
                  selv testarbeidet i alle oppdragene. Bakgrunn fra
                  industri og energi.
                </p>
                <p>
                  Tar oppdrag i hele Norge, samt regelmessig i Sverige
                  og Tyskland.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="border-t border-line py-32">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-12 gap-10 mb-20">
            <div className="md:col-span-3">
              <div className="eyebrow">03 / Verdier</div>
            </div>
            <div className="md:col-span-9">
              <h2 className="h-section">
                Fire ord. <em className="italic text-ink-dim">Lite småprat.</em>
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-px bg-line border border-line rounded">
            {values.map((v) => (
              <div key={v.title} className="bg-bg p-10">
                <div className="font-serif text-[clamp(32px,3vw,40px)] mb-4 leading-none">
                  {v.title}
                </div>
                <p className="text-sm text-ink-dim leading-relaxed">
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOLDING NOTE */}
      <section className="border-t border-line py-20">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-12 gap-10">
            <div className="md:col-span-3">
              <div className="eyebrow">04 / Eierskap</div>
            </div>
            <div className="md:col-span-9 max-w-2xl">
              <p className="text-ink-dim leading-relaxed text-[15px]">
                Sternblick AS er heleid av Cala Luna Holding AS, og er et
                partnerdrevet selskap uten eksterne investorer. Det betyr at
                ingen rapporterer oppover, og ingen kvartalsmål tvinger
                fram volumvekst som går på bekostning av kvalitet.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const values = [
  {
    title: "Ærlighet",
    body: "Også når den er ubehagelig. Spesielt da. Vi sier hva vi ser — til kunder, kandidater, og hverandre.",
  },
  {
    title: "Pålitelighet",
    body: "Vi gjør det vi sier vi skal gjøre. Også de tingene som ikke står i kontrakten. Også når ingen følger med.",
  },
  {
    title: "Kvalitet",
    body: "Få oppdrag, dyp involvering, langsiktig match. Vi måler oss på hvor mange som fortsatt er der etter tre år.",
  },
  {
    title: "Tålmodighet",
    body: "De rette folkene er sjelden klare når vi trenger dem. Vi venter, vi holder kontakten, vi gjør jobben skikkelig.",
  },
];
