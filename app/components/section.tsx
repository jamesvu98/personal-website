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

function SectionHeading({ number, title }: { number: number; title: string }) {
  return (
    <div className="flex items-center gap-4 py-5 sm:gap-6">
      <h2 className="shrink-0 text-2xl font-bold text-slate-300 sm:text-3xl md:text-4xl">
        <span className="mr-2 font-mono text-xl text-teal-300 sm:mr-3 sm:text-2xl md:text-3xl">
          {String(number).padStart(2, "0")}.
        </span>
        {title}
      </h2>
      <span className="h-px flex-1 bg-slate-700" aria-hidden="true" />
    </div>
  );
}
