"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/metode", label: "Metode" },
  { href: "/tjenester", label: "Tjenester" },
  { href: "/om-oss", label: "Om oss" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-bg/80 border-b border-line">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
        <Link
          href="/"
          className="font-serif text-2xl tracking-tighter text-ink no-underline"
          aria-label="Sternblick — forside"
        >
          Sternblick<span className="text-accent">.</span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`font-mono text-[11px] tracking-[0.2em] uppercase transition-colors ${
                  active ? "text-ink" : "text-ink-dim hover:text-ink"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/kontakt"
          className="hidden md:inline-block font-mono text-[11px] tracking-[0.2em] uppercase text-bg bg-ink rounded-full px-5 py-2.5 hover:bg-accent transition-colors"
        >
          Ta kontakt
        </Link>

        <div className="md:hidden">
          <MobileMenu pathname={pathname} />
        </div>
      </div>
    </header>
  );
}

function MobileMenu({ pathname }: { pathname: string }) {
  return (
    <details className="relative">
      <summary className="list-none font-mono text-[11px] tracking-[0.2em] uppercase text-ink-dim cursor-pointer">
        Meny
      </summary>
      <div className="absolute right-0 top-full mt-3 bg-elev border border-line rounded-lg p-4 min-w-[200px] z-50">
        <ul className="flex flex-col gap-3">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`font-mono text-[11px] tracking-[0.2em] uppercase ${
                  pathname === l.href ? "text-ink" : "text-ink-dim"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}
