import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { NavBar } from "~/components/navbar";
import { ExternalLinks } from "~/components/links";
import { references, type ReferenceItem } from "~/data";
import ExternalIcon from "~/assets/external-link.png";

export const Route = createFileRoute("/references")({
  head: () => ({
    meta: [
      { title: "References | James Vu" },
      {
        name: "description",
        content: "Saved reference materials, guides, and technical notes.",
      },
    ],
  }),
  component: ReferencesPage,
});

const TYPE_LABELS: Record<ReferenceItem["type"], string> = {
  html: "HTML Guide",
  external: "External Link",
  pdf: "PDF",
};

function ReferencesPage() {
  const [activeTag, setActiveTag] = useState<string>("All");

  const tags = useMemo(() => {
    const unique = new Set<string>();
    for (const item of references) {
      for (const tag of item.tags) {
        unique.add(tag);
      }
    }
    return ["All", ...Array.from(unique)];
  }, []);

  const filtered = useMemo(() => {
    if (activeTag === "All") return references;
    return references.filter((item) => item.tags.includes(activeTag));
  }, [activeTag]);

  return (
    <div className="flex min-h-dvh flex-col items-center">
      <NavBar />
      <main className="w-full max-w-4xl flex-1 px-6 pb-16 pt-28 sm:px-10 sm:pt-32 md:px-16 md:pb-24">
        <div className="flex items-center gap-4 py-4 sm:gap-6">
          <h1 className="shrink-0 text-3xl font-bold text-slate-300 sm:text-4xl">
            <span className="mr-2 font-mono text-2xl text-teal-300 sm:mr-3 sm:text-3xl">
              04.
            </span>
            References
          </h1>
          <span className="h-px flex-1 bg-slate-700" aria-hidden="true" />
        </div>

        <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
          A collection of guides, interactive labs, and miscellaneous technical
          materials I like to refer back to.
        </p>

        {tags.length > 1 && (
          <div
            className="mt-6 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter references by tag"
          >
            {tags.map((tag) => {
              const selected = activeTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setActiveTag(tag)}
                  aria-pressed={selected}
                  className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
                    selected
                      ? "border-teal-400 bg-teal-400/15 text-teal-300"
                      : "border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={item.href}
              className="flex flex-col rounded-xl bg-lightNavy p-6 text-slate-400"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="rounded border border-teal-400/40 bg-teal-400/10 px-2 py-0.5 font-mono text-xs text-teal-300">
                  {TYPE_LABELS[item.type]}
                </span>
                <time
                  dateTime={item.addedDate}
                  className="font-mono text-xs text-slate-500"
                >
                  {item.addedDate}
                </time>
              </div>

              <h2 className="mt-5 text-xl font-semibold text-slate-200">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-teal-300"
                >
                  {item.title}
                </a>
              </h2>

              <p className="mt-3 text-sm leading-relaxed">{item.desc}</p>

              <div className="mt-auto flex items-end justify-between gap-4 pt-6">
                <p className="font-mono text-xs text-slate-500">
                  {item.tags.join(", ")}
                </p>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${item.title}`}
                  className="shrink-0 transition-[filter] hover:hue-rotate-[-43deg]"
                >
                  <img src={ExternalIcon} alt="" width={24} height={24} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </main>
      <ExternalLinks />
    </div>
  );
}
