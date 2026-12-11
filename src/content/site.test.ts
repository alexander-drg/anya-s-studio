import { describe, expect, it } from "vitest";
import { artworks, watercolors, graphics, fascinations, isFeatured, isPublished, sortArtworks, seriesInfo, fascinationsSeriesInfo } from "./site";

describe("client-approved artwork years", () => {
  it("dates every public acrylic to 2024 in display order", () => {
    expect(sortArtworks(artworks.filter(isPublished)).map((a) => a.year)).toEqual(["2024", "2024", "2024", "2024", "2024"]);
  });

  it("dates watercolours to 2002, 2020, 2020 in their current order", () => {
    expect(watercolors.filter(isPublished).map((a) => a.year)).toEqual(["2002", "2020", "2020"]);
  });

  it("dates graphic works to 2021, 2026, 2021 in their current order", () => {
    expect(graphics.filter(isPublished).map((a) => a.year)).toEqual(["2021", "2026", "2021"]);
  });

  it("dates the displayed Fascinații work to 2026", () => {
    expect(fascinations.find((a) => a.id === "fasc-01")?.year).toBe("2026");
  });
});

describe("artwork visibility", () => {
  it("keeps the approved acrylic titles in display order and all three languages", () => {
    expect(sortArtworks(artworks.filter(isPublished)).map((a) => a.title)).toEqual([
      { ro: "Duioșie", en: "Duioșie", it: "Tenerezza" },
      { ro: "Bucurie", en: "Bucurie", it: "Gioia" },
      { ro: "Entuziasm", en: "Enthusiasm", it: "Entusiasmo" },
      { ro: "Solitudine", en: "Solitude", it: "Isolamento" },
      { ro: "Serenitate", en: "Serenitate", it: "Serenitate" },
    ]);
  });

  it("specifies the acrylic diameter as 50 cm in each language", () => {
    expect(seriesInfo.size).toEqual({ ro: "Diametru 50 cm", en: "Diameter 50 cm", it: "Diametro 50 cm" });
  });

  it("keeps Simbol at 100 by 120 cm", () => {
    expect(fascinations.find((a) => a.id === "fasc-01")?.size).toEqual({ ro: "100 × 120 cm", en: "100 × 120 cm", it: "100 × 120 cm" });
  });
  it("shows the approved circles in Acrilice, with Angoasă still hidden", () => {
    const visible = sortArtworks(artworks.filter(isPublished)).map((a) => a.id);
    expect(visible).toEqual(["ac-duiosie", "ac-bucurie", "fa-22", "fa-19", "ac-serenitate"]);
  });

  it("publishes three watercolours and three graphic works", () => {
    expect(watercolors.filter(isPublished).length).toBe(3);
    expect(graphics.filter(isPublished).length).toBe(3);
  });

  it("keeps hidden acrylics in the data", () => {
    expect(artworks.length).toBe(33);
  });

  it("never features an unpublished work", () => {
    const hidden = { id: "x", src: "", title: null, published: false, featured: true };
    expect(isFeatured(hidden)).toBe(false);
  });
});

import { nav, exhibitionCategories, offeredWorks } from "./site";describe("final structure", () => {
  it("Picturi has exactly Acrilice, Acuarelă, Grafică, Fascinații", () => {
    const kids = nav.find((n) => n.to === "/picturi")!.children!.map((c) => c.label.ro);
    expect(kids).toEqual(["Acrilice", "Acuarelă", "Grafică", "Fascinații"]);
  });
  it("exhibitions section is named Expoziții alese", () => {
    expect(nav.find((n) => n.to === "/expozitii")!.label.ro).toBe("Expoziții alese");
  });
  it("lists 1 solo, 3 group, 1 international exhibition and 2 offered works", () => {
    expect(exhibitionCategories.map((c) => c.entries.length)).toEqual([1, 3, 1]);
    expect(offeredWorks.length).toBe(2);
  });
  it("uses the supplied Bora.la article for Espressioni a Confronto", () => {
    const all = exhibitionCategories.flatMap((c) => c.entries);
    expect(all.find((e) => e.id === "ex-2025-espressioni")!.link).toBe(
      "https://bora.la/2025/07/17/espressioni-a-confronto-quando-larte-fa-dialogare-il-mondo-a-trieste/",
    );
  });

  it("does not invent a link for Fe-Mail-Art", () => {
    const all = exhibitionCategories.flatMap((c) => c.entries);
    expect(all.find((e) => e.id === "ex-2026-femailart")!.link).toBeUndefined();
  });
});

import { graphicSeriesInfo, externalWork, conceptLine } from "./site";

describe("conceptual statement capitalization", () => {
  it("uses natural initial capitals in Romanian, English and Italian", () => {
    const statement = (lang: "ro" | "en" | "it") =>
      [conceptLine.before, conceptLine.a, conceptLine.middle, conceptLine.b, conceptLine.after]
        .map((part) => part[lang])
        .join("");

    expect(statement("ro")).toBe("Unde Arta întâlnește Prezența.");
    expect(statement("en")).toBe("Where Art meets Presence.");
    expect(statement("it")).toBe("Dove l'Arte incontra la Presenza.");
  });
});
describe("client-supplied artwork metadata", () => {
  it("titles the watercolours Bunica, Iarna, Lămâi with their exact sizes", () => {
    expect(watercolors.map((w) => [w.title?.ro, w.size?.ro])).toEqual([
      ["Bunica", "21 × 29,7 cm"],
      ["Iarna", "19 × 24 cm"],
      ["Lămâi", "19 × 24 cm"],
    ]);
  });

  it("titles the graphic works and gives each its own size", () => {
    expect(graphics.map((w) => [w.title?.ro, w.size?.ro, w.year ?? null])).toEqual([
      ["Zbor paralel", "21 × 29,7 cm", "2021"],
      ["Chipurile dragostei", "50 × 50 cm", "2026"],
      ["Roșu grăbit", "29,7 × 42 cm", "2021"],
    ]);
  });

  it("keeps the Italian title for the square work in EN and IT, without inventing an English one", () => {
    const t = graphics.find((w) => w.id === "gr-02")!.title!;
    expect(t).toEqual({ ro: "Chipurile dragostei", en: "Le sfaccettature dell'amore", it: "Le sfaccettature dell'amore" });
  });

  it("describes the graphic technique as ink drawing on paper", () => {
    expect(graphicSeriesInfo.techniqueLong).toEqual({
      ro: "Desen cu cerneală pe hârtie",
      en: "Ink drawing on paper",
      it: "Disegno a inchiostro su carta",
    });
  });

  it("keeps each supplied exhibition photo on its intended entry", () => {
    const all = exhibitionCategories.flatMap((c) => c.entries);
    expect(all.find((e) => e.id === "ex-2026-femailart")!.photo).toBeTruthy();
    expect(all.filter((e) => e.photo).map((e) => e.id)).toEqual(["ex-2024-sedimenti", "ex-2025-oltre", "ex-2025-espressioni", "ex-2026-femailart"]);
  });

  it("uses the corrected craniosacral photo, the one without the black chair", () => {
    expect(externalWork[0].img).toContain("craniosacral_referinta_corectata");
  });

  it("uses the exact client paragraphs for the two secondary external references", () => {
    expect(externalWork.map((w) => w.text.ro)).toEqual([
      "„Îmbin sensibilitatea artistică cu o abordare blândă și intuitivă a corpului, creând spații de prezență, ascultare și reconectare cu sine.”",
      "„Ghidez prin desen fractal un proces creativ de autocunoaștere, în care culoarea, linia și forma devin instrumente de exprimare și transformare personală.”",
    ]);
    expect(externalWork.map((w) => w.href)).toEqual([
      "https://www.iahp.com/brindusa-nicolescu",
      "https://www.desenfractal.ro",
    ]);
  });
});

describe("focused exhibition update", () => {
  const entries = exhibitionCategories.flatMap((category) => category.entries);
  it("moves Solitudine to Acrylics while preserving the 2026 Golfo exhibition and link", () => {
    const work = artworks.find((a) => a.id === "fa-19");
    const exhibition = entries.find((e) => e.id === "ex-2026-golfo");
    expect(work?.year).toBe("2024");
    expect(work?.published).toBe(true);
    expect(work?.featured).toBe(false);
    expect(exhibition?.year).toBe("2026");
    expect(exhibition?.artworkIds).toBeUndefined();
    expect(exhibition?.link).toBe("https://bora.la/2026/01/29/i-magici-colori-del-nostro-golfo-mostra-darte-contemporanea/");
  });
  it("retains Angoasă and its image for future reuse", () => {
    const work = artworks.find((a) => a.id === "fa-02");
    expect(work?.published).toBe(false);
    expect(work?.year).toBe("2024");
    expect(work?.src).toBeTruthy();
    expect(work?.title?.ro).toBe("Angoasă");
  });
  it("moves Serenitate from the Oltre exhibition display into Acrylics", () => {
    const work = artworks.find((a) => a.id === "ac-serenitate");
    expect(work?.title?.ro).toBe("Serenitate");
    expect(work?.published).toBe(true);
    expect(work?.featured).toBe(false);
    expect(entries.find((e) => e.id === "ex-2025-oltre")?.supportingImages).toBeUndefined();
  });
  it("keeps donated photos distinct and outside the craniosacral reference", () => {
    expect(offeredWorks.every((e) => Boolean(e.photo))).toBe(true);
    expect(offeredWorks[0]?.photo).not.toBe(offeredWorks[1]?.photo);
    for (const work of offeredWorks) {
      expect(externalWork[0].img).not.toBe(work.photo);
      expect(externalWork[0].supportingImages?.map((image) => image.src)).not.toContain(work.photo);
    }
  });
  it("keeps only clearly readable impression text, without the unconfirmed word or signatures", () => {
    const impressions = entries.find((e) => e.id === "ex-2024-sedimenti")!.impressions!;
    expect(impressions).toHaveLength(2);
    for (const impression of impressions) {
      expect(impression.text).not.toMatch(/[\[({]/);
      expect(impression.text).not.toMatch(/\be\s*[.,]/);
    }
    expect(impressions[1]!.text).toBe(
      "Uno splendido incontro in cui si sono incontrate arte, sentire, bellezza. Un abbraccio con il cuore colmo di gioia per aver incontrato una persona splendida.",
    );
  });
});

describe("December gallery follow-up", () => {
  it("keeps exactly the original three featured paintings on the homepage", () => {
    expect(sortArtworks(artworks.filter(isFeatured)).map((a) => a.id)).toEqual(["ac-duiosie", "ac-bucurie", "fa-22"]);
  });

  it('publishes the new supplied painting in Fascinații as „Sentimente", 150 × 120 cm', () => {
    const work = fascinations.find((a) => a.id === "fasc-02");
    expect(work?.published).toBe(true);
    expect(work?.src).toContain("fascinatie_noua.jpeg");
    expect(work?.title).toEqual({ ro: "Sentimente", en: "Sentimente", it: "Sentimente" });
    expect(work?.size).toEqual({ ro: "150 × 120 cm", en: "150 × 120 cm", it: "150 × 120 cm" });
    expect(fascinationsSeriesInfo.size).toBeUndefined();
    expect(work?.year).toBeUndefined();
    expect(work?.technique).toBeNull();
  });
});
