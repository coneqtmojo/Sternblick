"use client";

export default function HeroCinematic() {
  return (
    <section className="hero-cinematic">
      <svg
        className="hero-stars"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g fill="#f5f1ea">
          {[
            [80, 120, 0.8, 0.4],
            [220, 80, 1.2, 0.55],
            [380, 220, 0.6, 0.35],
            [520, 60, 1, 0.5],
            [680, 180, 0.8, 0.45],
            [840, 100, 1.4, 0.7],
            [980, 240, 0.7, 0.4],
            [1120, 80, 1.1, 0.55],
            [1280, 200, 0.9, 0.5],
            [1440, 120, 0.8, 0.45],
            [120, 380, 0.7, 0.35],
            [320, 440, 1, 0.5],
            [540, 360, 0.6, 0.3],
            [760, 480, 1.3, 0.65],
            [980, 400, 0.8, 0.45],
            [1200, 460, 0.7, 0.4],
            [1380, 380, 1, 0.5],
            [60, 600, 0.8, 0.4],
            [240, 680, 1.1, 0.55],
            [440, 620, 0.7, 0.4],
            [640, 720, 0.9, 0.5],
            [860, 640, 1.2, 0.6],
            [1080, 700, 0.6, 0.35],
            [1280, 640, 0.8, 0.45],
            [1480, 720, 1, 0.5],
            [180, 820, 0.7, 0.4],
            [420, 860, 0.8, 0.45],
            [700, 820, 0.6, 0.35],
            [1020, 860, 0.9, 0.5],
            [1320, 820, 0.7, 0.4],
          ].map(([cx, cy, r, op], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} opacity={op} />
          ))}
        </g>
      </svg>
      <div className="hero-glow" />

      <div className="hero-container hero-content">
        <div className="hero-eyebrow">
          <span className="hero-rule" />
          <span className="mask-reveal mr-d1">
            <span>Boutique headhunting · siden 2014</span>
          </span>
        </div>

        <h1 className="hero-h1">
          <span className="mask-reveal mr-d2">
            <span>Den rette&nbsp;</span>
          </span>
          <span className="word-rotator" aria-live="polite">
            <span>personen.</span>
            <span>CTO-en.</span>
            <span>lederen.</span>
            <span>founderen.</span>
            <span>spesialisten.</span>
          </span>
          <br />
          <span className="mask-reveal mr-d3">
            <span>
              <em className="hero-accent">Ikke den raskeste.</em>
            </span>
          </span>
        </h1>

        <div className="hero-lede-row">
          <p className="mask-reveal mr-d4 hero-lede-text">
            <span>
              Sternblick er et lite headhuntingmiljø i Stavanger og Egersund.
              Vi rekrutterer ledere og spesialister gjennom relasjoner,
              tålmodighet, og psykometrisk presisjon — ikke gjennom
              jobbportaler eller volum.
            </span>
          </p>
        </div>

        <div className="hero-stats-cinema">
          <Stat label="Etablert" value="2014" />
          <Stat label="Oppdrag per år" value="~45" />
          <Stat label="Kontorer" value="2" />
          <Stat label="Rekkevidde" value="DE · SE · NO" />
        </div>

        <div className="marquee-band" aria-hidden="true">
          <div className="marquee-track">
            {[
              "Software",
              "Energi",
              "Maritim",
              "Akvakultur",
              "Green-tech",
              "Industri",
              "Software",
              "Energi",
              "Maritim",
              "Akvakultur",
              "Green-tech",
              "Industri",
            ].map((s, i) => (
              <span key={i}>{s}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="scroll-cue">Scroll</div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="mask-reveal mr-d4">
      <span className="hero-stat-block">
        <span className="hero-stat-label">{label}</span>
        <span className="hero-stat-value">{value}</span>
      </span>
    </div>
  );
}
