import Image from "next/image";

export const metadata = {
  title: "Kontakt — Sternblick",
  description:
    "Kontorer i Stavanger og Egersund. Ring eller skriv direkte til Vidar Fredriksen.",
};

export default function KontaktPage() {
  return (
    <>
      {/* HERO */}
      <section className="max-w-[1320px] mx-auto px-6 md:px-10 pt-24 md:pt-40 pb-20">
        <div className="eyebrow flex items-center gap-3 mb-10">
          <span className="w-8 h-px bg-accent" />
          Kontakt
        </div>
        <h1 className="h-display max-w-[18ch]">
          Snakk direkte. <em className="italic text-accent">Ingen filter.</em>
        </h1>
        <p className="mt-12 max-w-2xl text-[19px] leading-[1.55] text-ink-dim">
          Du kommer rett til en av oss. Ingen sentralbord, ingen
          skjemarunder. En halvtime på telefon avklarer som regel om vi
          kan være rett firma for oppdraget.
        </p>
      </section>

      {/* DIRECT CONTACT */}
      <section className="border-t border-line py-20">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-12 gap-10 max-w-5xl mx-auto items-stretch">
            <div className="md:col-span-4 min-h-[480px] md:min-h-0">
              <div className="relative w-full h-full overflow-hidden rounded-lg border border-line bg-card aspect-[4/5] md:aspect-auto">
                <Image
                  src="/images/vidar-portrait.webp"
                  alt="Vidar Fredriksen, daglig leder i Sternblick"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            </div>
            <article className="md:col-span-8 border border-line rounded-lg p-10 md:p-12 hover:bg-elev transition-colors h-full">
            <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-accent mb-6">
              Daglig leder · Eier
            </div>
            <h2 className="font-serif text-[clamp(36px,4vw,56px)] leading-none mb-3">
              Vidar Fredriksen
            </h2>
            <div className="text-ink-dim text-sm mb-10">
              Egersund &amp; Stavanger
            </div>

            <dl className="grid md:grid-cols-2 gap-10 mb-12">
              <div>
                <dt className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-faint mb-2">
                  Telefon
                </dt>
                <dd>
                  <a
                    href="tel:+4791310683"
                    className="font-serif text-[clamp(28px,3vw,40px)] hover:text-accent transition-colors"
                  >
                    +47 913 10 683
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-faint mb-2">
                  E-post
                </dt>
                <dd>
                  <a
                    href="mailto:vidar@sternblick.no"
                    className="font-serif text-[clamp(24px,2.6vw,32px)] hover:text-accent transition-colors break-all"
                  >
                    vidar@sternblick.no
                  </a>
                </dd>
              </div>
            </dl>

            <div className="pt-10 border-t border-line grid md:grid-cols-2 gap-10">
              <div>
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-faint mb-2">
                  Egersund
                </div>
                <div className="text-sm text-ink leading-relaxed">
                  Elganeveien 1<br />
                  Egersund Forum<br />
                  4373 Egersund
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-faint mb-2">
                  Stavanger
                </div>
                <div className="text-sm text-ink leading-relaxed">
                  Hospitalsgata 6<br />
                  Greenhouse<br />
                  4006 Stavanger
                </div>
              </div>
            </div>
            </article>
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="border-t border-line py-32">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-12 gap-10">
            <div className="md:col-span-4">
              <div className="eyebrow mb-6">Eller skriv her</div>
              <h2 className="h-section">
                Et oppdrag. <em className="italic text-ink-dim">En idé.</em>
              </h2>
              <p className="mt-8 text-ink-dim text-sm leading-relaxed max-w-md">
                Vi svarer normalt innen samme arbeidsdag. Hvis det haster,
                er det fortsatt bedre å ringe.
              </p>
            </div>

            <form
              className="md:col-span-8 space-y-8"
              method="post"
              action="mailto:vidar@sternblick.no"
              encType="text/plain"
            >
              <Field label="Navn" name="navn" />
              <Field label="Selskap" name="selskap" />
              <div className="grid md:grid-cols-2 gap-8">
                <Field label="E-post" name="epost" type="email" />
                <Field label="Telefon" name="telefon" type="tel" />
              </div>
              <Field label="Hva gjelder det?" name="melding" multiline />

              <button
                type="submit"
                className="font-mono text-[11px] tracking-[0.25em] uppercase text-bg bg-ink rounded-full px-8 py-4 hover:bg-accent transition-colors"
              >
                Send melding
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  multiline = false,
}: {
  label: string;
  name: string;
  type?: string;
  multiline?: boolean;
}) {
  const common =
    "w-full bg-transparent border-0 border-b border-line focus:border-accent outline-none py-3 text-ink placeholder:text-ink-faint text-[17px] transition-colors";
  return (
    <label className="block">
      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-faint">
        {label}
      </span>
      {multiline ? (
        <textarea name={name} rows={4} className={`${common} resize-none mt-3`} />
      ) : (
        <input type={type} name={name} className={`${common} mt-3`} />
      )}
    </label>
  );
}

