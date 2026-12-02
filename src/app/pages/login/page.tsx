import { ArrowUpRight, ClipboardList, GraduationCap, ListChecks, type LucideIcon } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { loginPortals } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = {
  ...pageMeta({
    title: "Login",
    description: "Staff login for Goyal Petrofils Yarns Pvt. Ltd.: choose the task manager, Google Form or learning management system.",
    path: "/pages/login",
  }),
  // A staff-only chooser page has nothing for search engines to show.
  robots: { index: false, follow: true },
};

const portalIcons: Record<(typeof loginPortals)[number]["icon"], LucideIcon> = {
  tasks: ListChecks,
  form: ClipboardList,
  learning: GraduationCap,
};

export default function LoginPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Login", href: "/pages/login" }]}
        eyebrow="Staff login"
        title="Where would you like to log in?"
        intro={<p>Choose a category below. It opens in a new tab, where you sign in with your usual details.</p>}
      />

      <section aria-label="Login categories" className="section-y">
        <div className="container-page">
          <ul className="grid gap-6 md:grid-cols-3">
            {loginPortals.map((portal) => {
              const Icon = portalIcons[portal.icon];
              return (
                <li key={portal.href}>
                  <article className="card-lift group relative flex h-full flex-col rounded-sm border border-line bg-surface p-6 transition-transform duration-300 hover:-translate-y-1.5 motion-reduce:hover:translate-y-0 md:p-8">
                    <span className="inline-flex size-12 items-center justify-center rounded-sm bg-brand-tint text-brand">
                      <Icon aria-hidden="true" className="size-6" />
                    </span>
                    <h2 className="mt-6 font-display text-[1.5rem] leading-snug text-ink">
                      <a
                        href={portal.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="after:absolute after:inset-0 focus-visible:outline-none"
                      >
                        {portal.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </h2>
                    <p className="mt-2 text-ink-2">{portal.description}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-medium text-brand group-hover:text-brand-strong">
                      Log in
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
