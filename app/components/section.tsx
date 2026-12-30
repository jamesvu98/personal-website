import { ReactNode } from "react";

export function Section({
  htmlId,
  number,
  title,
  children,
}: {
  htmlId: string;
  number: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={htmlId}
      className={`${number !== 1 ? "mt-20 md:mt-28" : ""} scroll-mt-24 text-slate-400`}
    >
      <SectionHeading number={number} title={title} />
      {children}
    </section>
  );
}

export function SectionHeading({
  number,
  title,
  as: Tag = "h2",
}: {
  number: number;
  title: string;
  as?: "h1" | "h2";
}) {
  const isPrimary = Tag === "h1";
  return (
    <div
      className={`flex items-center gap-4 sm:gap-6 ${isPrimary ? "py-4" : "py-5"}`}
    >
      <Tag
        className={`shrink-0 font-bold text-slate-300 ${
          isPrimary
            ? "text-3xl sm:text-4xl"
            : "text-2xl sm:text-3xl md:text-4xl"
        }`}
      >
        <span
          className={`mr-2 font-mono text-teal-300 sm:mr-3 ${
            isPrimary
              ? "text-2xl sm:text-3xl"
              : "text-xl sm:text-2xl md:text-3xl"
          }`}
        >
          {String(number).padStart(2, "0")}.
        </span>
        {title}
      </Tag>
      <span className="h-px flex-1 bg-slate-700" aria-hidden="true" />
    </div>
  );
}
