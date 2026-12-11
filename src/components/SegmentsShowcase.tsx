import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { photos, type Photo } from "@/lib/images";
import { formatCount, getProduct, type Product } from "@/lib/products";

type Segment = {
  name: string;
  usedFor: string;
  href: string;
  photo: Photo;
  /** Accent colour that gives each segment its own look; tuned to read on the dark photo overlay. */
  accent: string;
  blurb: string;
  slugs: string[];
};

/** Each segment links to an existing page; product names and counts come from the catalogue. */
const segments: Segment[] = [
  {
    name: "Hosiery Yarns",
    usedFor: "Socks, hosiery & fine-gauge knits",
    href: "/products/acrylic-nylon-worsted-blended-dyed-yarn",
    photo: photos.hosiery,
    accent: "#7cc0ff",
    blurb: "Soft yet strong blended and spun yarns that run cleanly on fine-gauge hosiery machines.",
    slugs: ["acrylic-nylon-worsted-blended-dyed-yarn", "acrylic-polyester-blended-dyed-yarn", "spun-virgin-yarn-ring-spun"],
  },
  {
    name: "Knitting Yarns",
    usedFor: "Knitwear & fabric manufacturing",
    href: "/pages/product-range#dyed-blended",
    photo: photos.yarnConesShelf,
    accent: "#ff8fc7",
    blurb: "Dyed worsted, blended, mélange and chenille yarns with even colour depth and colour retention.",
    slugs: ["acrylic-worsted-dyed-yarn", "melanges-and-dyed", "chenille-dyed-yarn"],
  },
  {
    name: "Hand Knitting Yarns",
    usedFor: "Hand knitting",
    href: "/products/hand-knitting-yarn",
    photo: photos.oliveraStillLife,
    accent: "#ffc94d",
    blurb: "Thirteen named qualities, from G.Smart and Dazzling to Signature, designed for comfort and stitch definition.",
    slugs: ["hand-knitting-yarn"],
  },
  {
    name: "Handicraft Yarns",
    usedFor: "Crochet & decorative crafts",
    href: "/collections/handicraft-yarns",
    photo: photos.crochetSquares,
    accent: "#5fe0a8",
    blurb: "Crochet, fancy and feather/fur yarns that add texture and colour to handmade pieces.",
    slugs: ["crochet-yarn", "fancy-yarn", "geetex-mercy-plus-yarn-feather-wool-fur-yarn"],
  },
  {
    name: "Carpet Yarns",
    usedFor: "Carpets & rugs",
    href: "/products/carpet-yarn",
    photo: photos.carpet,
    accent: "#ff9b7a",
    blurb: "Durable yarn engineered for high-traffic, heavy-use carpets and rugs.",
    slugs: ["carpet-yarn", "spun-virgin-yarn-ring-spun"],
  },
];

function productsFor(s: Segment) {
  return s.slugs.map(getProduct).filter((p): p is Product => Boolean(p));
}

/**
 * Home-page segment row. Desktop: all five segments sit in one row; hovering (or keyboard-focusing) a panel
 * widens it and reveals its details. Touch / small screens: panels stack with the details always visible.
 * Pure CSS — no client JavaScript.
 */
export function SegmentsShowcase() {
  return (
    <section id="segments" aria-labelledby="segments-title" className="border-b border-line bg-paper py-12 md:py-16">
      <div className="container-page">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">Our segments</p>
            <h2 id="segments-title" className="mt-2 font-display text-h2 font-normal text-ink">
              Yarn segments
            </h2>
          </div>
          <p className="max-w-md text-ink-2 desk:text-right">
            <span className="hidden desk:inline">Hover over a segment to see its yarns, counts and uses.</span>
            <span className="desk:hidden">Five segments, one mill — pick the yarn built for your work.</span>
          </p>
        </div>

        <ul className="mt-8 flex flex-col gap-3 desk:h-[32rem] desk:flex-row">
          {segments.map((s, i) => {
            const items = productsFor(s);
            const count = items.map(formatCount).find(Boolean);
            return (
              <li
                key={s.name}
                style={{ "--accent": s.accent } as CSSProperties}
                className="group relative isolate flex min-h-[26rem] overflow-hidden rounded-sm bg-ink text-on-dark shadow-sm desk:min-h-0 desk:flex-1 desk:transition-[flex-grow] desk:duration-500 desk:ease-out desk:hover:flex-[2.6] desk:focus-within:flex-[2.6] motion-reduce:transition-none"
              >
                <Image
                  src={s.photo.src}
                  alt=""
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/55 to-black/10 transition-colors duration-500 desk:group-hover:from-black/95 desk:group-hover:via-black/70"
                />
                {/* Accent bar — the per-segment colour */}
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-[var(--accent)]" />

                <div className="flex w-full flex-col justify-between p-5 md:p-6">
                  <span className="font-display text-4xl leading-none text-[var(--accent)] italic md:text-5xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <p className="eyebrow text-[var(--accent)]">{s.usedFor}</p>
                    <h3 className="mt-2 font-display text-2xl leading-tight md:text-3xl">
                      <Link
                        href={s.href}
                        className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-[-4px] focus-visible:after:outline-[var(--accent)]"
                      >
                        {s.name}
                      </Link>
                    </h3>

                    {/* Details: always shown on touch/small screens, revealed on hover/focus on desktop */}
                    <div className="grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-500 ease-out desk:grid-rows-[0fr] desk:opacity-0 desk:group-hover:grid-rows-[1fr] desk:group-hover:opacity-100 desk:group-focus-within:grid-rows-[1fr] desk:group-focus-within:opacity-100 motion-reduce:transition-none">
                      <div className="overflow-hidden desk:min-w-[19rem]">
                        <p className="mt-3 text-[0.95rem] leading-relaxed text-on-dark/85">{s.blurb}</p>
                        <ul className="mt-4 flex flex-wrap gap-1.5">
                          {items.map((p) => (
                            <li
                              key={p.slug}
                              className="rounded-full border border-[var(--accent)]/60 bg-black/30 px-2.5 py-1 text-xs text-on-dark/90"
                            >
                              {p.name}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-4 flex items-center justify-between gap-3 border-t border-on-dark/20 pt-3 text-sm">
                          <span className="spec text-on-dark/75">{count ? `Count ${count}` : `${items.length} yarns`}</span>
                          <span className="inline-flex items-center gap-1.5 font-medium text-[var(--accent)]">
                            Explore <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
