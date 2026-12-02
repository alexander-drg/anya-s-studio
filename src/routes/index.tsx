import { createFileRoute, Link } from "@tanstack/react-router";


import heroImage from "@/assets/atelier_intro.jpeg";
import { ContinuousLine } from "@/components/ContinuousLine";
import { Reveal } from "@/components/Reveal";
import {
  artistStatement,
  artworks,
  isFeatured,
  sortArtworks,
  conceptLine,
  exhibitionsLabel,
  seriesInfo,
  untitledLabel,
} from "@/content/site";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Brîndușa Nicolescu · Unde ARTA întâlnește PREZENȚA" },
      {
        name: "description",
        content:
          "Cultivarea prezenței prin artă, percepție și experiență creativă. Pictură Fluid Art, Desen Fractal și întâlniri în liniște.",
      },
      { property: "og:title", content: "Brîndușa Nicolescu · Unde ARTA întâlnește PREZENȚA" },
      {
        property: "og:description",
        content: "Cultivarea prezenței prin artă, percepție și experiență creativă.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function ConceptLine() {
  const t = useT();
  return (
    <p className="concept-statement text-2xl leading-snug md:text-3xl">
      {t(conceptLine.before)}
      <span>{t(conceptLine.a)}</span>
      {t(conceptLine.middle)}
      <span>{t(conceptLine.b)}</span>
      {t(conceptLine.after)}
    </p>
  );
}

function Home() {
  const t = useT();
  const statementLines = t(artistStatement).split("\n");
  const preview = sortArtworks(artworks.filter(isFeatured));

  return (
    <>
      <section className="relative -mt-[3.75rem] flex h-[100svh] min-h-[34rem] w-full flex-col justify-end overflow-hidden md:-mt-[4.5rem]">
        <img
          src={heroImage}
          alt="Atelierul artistei"
          className="absolute inset-0 h-full w-full object-cover object-[34%_50%] md:object-center"
        />
        <div aria-hidden="true" className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />
        <div className="relative z-10 mx-auto flex w-full max-w-[110rem] flex-col justify-end px-6 pb-14 text-hero-foreground md:px-12 md:pb-16">
          <blockquote className="max-w-2xl font-serif text-lg leading-relaxed font-light md:text-2xl" style={{ textShadow: "var(--hero-shadow)" }}>
            {statementLines.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </blockquote>
          <a href="#introducere" aria-label="Continuă" className="mt-8 block h-10 w-6 opacity-70">
            <span className="mx-auto block h-10 w-px bg-current" />
          </a>
        </div>
      </section>

      <section id="introducere" className="page-shell section-space-compact">
        <Reveal className="max-w-xl border-t border-border pt-6">
          <ConceptLine />
          <Link to="/despre" className="label-xs quiet-link mt-5 inline-block">
            {t({ ro: "Povestea mea", en: "My story", it: "La mia storia" })} →
          </Link>
        </Reveal>
      </section>


      <section className="page-shell section-space">
        <Reveal className="flex flex-wrap items-end justify-between gap-4 border-t border-border pt-5">
          <div>
            <p className="label-xs">{t(seriesInfo.title)}</p>
            <h2 className="mt-2 font-serif text-3xl font-light">Picturi</h2>
          </div>
          <Link to="/picturi/acrilice" className="label-xs quiet-link">Descoperă picturile →</Link>
        </Reveal>
        <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {preview.map((artwork, index) => (
            <Reveal key={artwork.id} delay={index * 55}>
              <Link to="/picturi/acrilice" className="img-zoom block aspect-square">
                <img src={artwork.src} alt="Lucrare Fluid Art, Trieste 2024" loading="lazy" className="h-full w-full object-contain" />
              </Link>
              <p className="label-xs mt-2">{artwork.title ? t(artwork.title) : t(untitledLabel)}</p>
              {artwork.year && <p className="label-xs mt-1">{artwork.year}</p>}
            </Reveal>
          ))}
        </div>
      </section>

      <section className="page-shell section-space">
        <div className="grid gap-6 md:grid-cols-12">
          <Reveal delay={80} className="border-t border-border pt-4 md:col-span-12">
            <h2 className="font-serif text-3xl font-light">{t(exhibitionsLabel)}</h2>
            <Link to="/expozitii" className="label-xs quiet-link mt-5 inline-block">{t(exhibitionsLabel)} →</Link>
          </Reveal>
        </div>
      </section>

      <section className="page-shell pb-20 pt-8 md:pb-24">
        <Reveal className="grid items-end gap-6 border-t border-border pt-6 md:grid-cols-12">
          <div className="md:col-span-7"><ConceptLine /></div>
          <div className="md:col-span-3 md:col-start-10 md:text-right">
            <Link to="/contact" className="label-xs quiet-link">Contact →</Link>
          </div>
        </Reveal>
        <ContinuousLine variant="loop" className="mt-8 h-14 w-40 text-[var(--color-sage)]" />
      </section>
    </>
  );
}