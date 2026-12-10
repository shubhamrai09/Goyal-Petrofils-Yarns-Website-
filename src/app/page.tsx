import Image from "next/image";
import { MapPin } from "lucide-react";
import { ButtonLink, JsonLd, StatStrip } from "@/components/ui";
import { CtaBand } from "@/components/blocks";
import { SegmentsShowcase } from "@/components/SegmentsShowcase";
import {
  BlogsSection,
  BooksSection,
  BusinessInquirySection,
  LocationSection,
  CertificationsSection,
  InstagramSection,
  DirectorMessageSection,
  MadeForPeopleSection,
  StorySection,
  SustainabilitySection,
  TestimonialsSection,
  VisionMissionValuesSection,
} from "@/components/home-sections";
import { photos } from "@/lib/images";
import { products } from "@/lib/products";
import { SITE_URL, company, contact, stats, whatsappLink } from "@/lib/site";
import { blogs, getArticles } from "@/lib/articles";
import { toSummary } from "@/lib/article-summary";
import { pageMeta } from "@/lib/seo";
import { HeroFade, HeroVideo, Stagger, StaggerItem } from "@/components/motion";

export const metadata = pageMeta({
  title: "Goyal Petrofils Yarns Pvt. Ltd. | Acrylic, Blended, Dyed & Handicraft Yarn Manufacturer in Ludhiana, Est. 1977",
  absoluteTitle: true,
  description:
    "Goyal Petrofils Yarns Pvt. Ltd. manufactures acrylic worsted, blended, dyed, chenille, hand knitting, crochet and carpet yarns in Ludhiana, Punjab. Established 1977; supplying 16+ Indian states and 7+ countries.",
  path: "/",
  image: photos.hero.src,
});

export default function HomePage() {
  // Three most recent published articles across both blogs; cards use the blog's cover photo (articles carry no images).
  const latest = getArticles()
    .slice(0, 3)
    .map((a) => ({ ...toSummary(a), photo: blogs[a.blog].photo }));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: company.legalName,
          url: SITE_URL,
          publisher: { "@id": `${SITE_URL}/#organization` },
        }}
      />

      {/* Hero — looping video background with the company name on top */}
      <section aria-labelledby="hero-title" className="relative isolate overflow-hidden border-b border-line bg-ink text-on-dark">
        <HeroVideo clips={["/hero-third.mp4", "/hero-second-smooth.mp4"]} poster="/hero-poster.jpg" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        <HeroFade className="container-page grid min-h-[calc(100svh-4.5rem)] items-center gap-10 py-16 md:py-24 lg:grid-cols-12">
          <Stagger onMount className="flex flex-col items-start lg:col-span-7">
            <StaggerItem as="p" className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-on-dark/80">
              <span>{company.legalName}</span>
              <span aria-hidden="true" className="h-px w-6 bg-on-dark/50" />
              <span>Since {company.founded}</span>
            </StaggerItem>
            <StaggerItem>
              <h1 id="hero-title" className="mt-6">
                <Image
                  src="/brand/geetex-hero-logo.webp"
                  alt="GEE TEX Knitting Yarns"
                  width={1400}
                  height={561}
                  unoptimized
                  preload
                  className="block h-[clamp(88px,4rem+5vw,140px)] w-auto"
                />
              </h1>
            </StaggerItem>
            <StaggerItem as="p" className="mt-6 max-w-2xl font-display text-2xl italic leading-snug text-on-dark md:text-3xl">
              Yarn engineered to run cleanly on your machines.
            </StaggerItem>
            <StaggerItem as="p" className="mt-4 max-w-2xl text-base leading-relaxed text-on-dark/85 md:text-lg">
              {company.legalName} manufactures acrylic worsted, blended, dyed and handicraft yarns in Ludhiana — trusted by
              manufacturers across India and in 7+ countries for consistent quality and reliable supply.
            </StaggerItem>
            <StaggerItem className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href="/pages/product-range">Explore products</ButtonLink>
              <ButtonLink
                href="/pages/contact#enquiry"
                variant="secondary"
                icon="none"
                className="!border-on-dark/70 !bg-transparent !text-on-dark hover:!bg-on-dark/15"
              >
                Request an enquiry
              </ButtonLink>
              <ButtonLink
                href={whatsappLink("Hi, I'd like to request a yarn sample.")}
                variant="ghost"
                icon="external"
                className="ml-1 !text-on-dark hover:!bg-on-dark/15"
              >
                Request a sample on WhatsApp
              </ButtonLink>
            </StaggerItem>
          </Stagger>
          {/* Factory location — map card on the right of the hero */}
          <div className="w-full max-w-md justify-self-end overflow-hidden rounded-xs border border-on-dark/25 bg-black/45 backdrop-blur-sm lg:col-span-5">
            <iframe
              src={contact.mapsEmbedUrl}
              title="Map showing Goyal Petrofils Yarns Pvt. Ltd., Rahon Road, Village Meharban, Ludhiana"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block aspect-[4/3] w-full border-0"
            />
            <div className="flex gap-3 p-5">
              <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-on-dark" strokeWidth={1.5} />
              <div>
                <p className="font-display text-lg font-semibold text-on-dark">{company.legalName}</p>
                <p className="mt-1 text-sm leading-relaxed text-on-dark/85">
                  Next to Sangam Resort, Opp. Petrol Pump, 4.5km from Jodhewal Chowk, Rahon Road, Village Meharban, Ludhiana
                </p>
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-on-dark underline underline-offset-4 hover:text-on-dark/80"
                >
                  Get directions on Google Maps
                </a>
              </div>
            </div>
          </div>
        </HeroFade>
        <div className="container-page pb-4">
          <StatStrip items={stats} dark />
        </div>
        <div aria-hidden="true" className="marquee overflow-hidden border-t border-on-dark/20 bg-black/40 py-4 backdrop-blur-sm">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex shrink-0 items-center">
                {products.map((p) => (
                  <li key={p.slug} className="flex items-center gap-6 px-6 font-display text-xl text-on-dark/90 italic">
                    {p.name}
                    <span className="size-1.5 rounded-full bg-brand" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* Yarn segments — one row, hover to reveal details */}
      <SegmentsShowcase />

      <StorySection />
      <DirectorMessageSection />
      <VisionMissionValuesSection />
      <BooksSection />
      <BlogsSection latest={latest} />
      <SustainabilitySection />
      <TestimonialsSection />
      <InstagramSection />
      <CertificationsSection />
      <MadeForPeopleSection />
      <BusinessInquirySection />
      <LocationSection />

      {/* Closing contact band (unchanged) */}
      <CtaBand />
    </>
  );
}
