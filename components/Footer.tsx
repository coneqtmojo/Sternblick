import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-line mt-32 py-20">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <p className="font-serif italic text-ink-dim text-[26px] leading-[1.25] max-w-md">
              "Den rette personen sjelden søker. Vi finner henne uansett."
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-faint mb-4">
              Stavanger
            </div>
            <div className="text-sm text-ink-dim leading-relaxed">
              Hospitalsgata 6<br />
              Greenhouse<br />
              4006 Stavanger
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-faint mb-4">
              Egersund
            </div>
            <div className="text-sm text-ink-dim leading-relaxed">
              Elganeveien 1<br />
              Egersund Forum<br />
              4373 Egersund
            </div>
          </div>

          <div className="md:col-span-1 flex md:justify-end">
            <Link
              href="/kontakt"
              className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink hover:text-accent transition-colors"
            >
              Ta kontakt →
            </Link>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-line flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-faint">
            Sternblick AS · Etabl. 2014 · Org.nr 913 879 459
          </div>
          <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-faint">
            Excellence in recruiting
          </div>
        </div>
      </div>
    </footer>
  );
}
