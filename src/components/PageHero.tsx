import Link from "next/link";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";

export type Crumb = { name: string; path: string };

/**
 * Standard interior-page header: breadcrumb trail, H1, optional standfirst.
 * pt-32 clears the fixed header (40px utility bar + 64px nav = 104px).
 * Emits the BreadcrumbList schema contentplan.md requires on every page.
 */
export default function PageHero({
  title,
  standfirst,
  trail,
}: {
  title: string;
  standfirst?: string;
  trail: Crumb[];
}) {
  const full: Crumb[] = [{ name: "Home", path: "/" }, ...trail];

  return (
    <section className="bg-navy pb-16 pt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(full))}
      />

      <div className="container">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-white/50">
            {full.map((crumb, i) => {
              const isLast = i === full.length - 1;
              return (
                <li key={crumb.path} className="flex items-center gap-2">
                  {isLast ? (
                    <span aria-current="page" className="text-white/70">
                      {crumb.name}
                    </span>
                  ) : (
                    <>
                      <Link
                        href={crumb.path}
                        className="transition-colors hover:text-orange"
                      >
                        {crumb.name}
                      </Link>
                      <span aria-hidden="true" className="text-white/30">
                        /
                      </span>
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div aria-hidden="true" className="mt-6 h-10 w-px bg-orange" />

        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold uppercase leading-[1.05] text-white lg:text-6xl">
          {title}
        </h1>

        {standfirst && (
          <p className="mt-5 max-w-2xl text-lg text-white/60">{standfirst}</p>
        )}
      </div>
    </section>
  );
}
