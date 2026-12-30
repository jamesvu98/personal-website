import { useId, useState } from "react";
import { RippleButton } from "./ripple";
import { work_exp } from "~/data";
import { Item } from "./list-item";

const employers = Object.keys(work_exp);

export function WorkExperience() {
  const [activeStint, setActiveStint] = useState(employers[0]);
  const baseId = useId();
  const activeIndex = employers.indexOf(activeStint);
  const activeExp = work_exp[activeStint];

  return (
    <div className="mt-4 flex flex-col gap-6 md:grid md:grid-cols-[minmax(140px,1fr)_2px_4fr] md:gap-0">
      <div
        role="tablist"
        aria-label="Employers"
        className="flex overflow-x-auto border-b-2 border-slate-700 md:flex-col md:overflow-visible md:border-b-0"
      >
        {employers.map((employer) => (
          <RippleButton
            key={employer}
            id={`${baseId}-tab-${employer}`}
            text={employer}
            isActive={activeStint === employer}
            onSelect={() => setActiveStint(employer)}
          />
        ))}
      </div>

      <div
        aria-hidden="true"
        className="hidden h-12 rounded-full bg-teal-400 transition-transform duration-300 md:block"
        style={{
          transform: `translateY(calc(3rem * ${activeIndex}))`,
        }}
      />

      <div
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${activeStint}`}
        tabIndex={0}
        className="md:px-10"
      >
        <h3 className="text-xl font-bold text-slate-300 sm:text-2xl">
          {activeExp.role} @{" "}
          <a
            href={activeExp.link}
            target="_blank"
            rel="noreferrer"
            className="group relative inline-block text-teal-400"
          >
            {activeStint}
            <span className="absolute bottom-0 left-0 h-[3px] w-full scale-x-0 bg-teal-400 transition-transform duration-300 group-hover:scale-x-100" />
          </a>
        </h3>
        <p className="mt-2 font-mono text-sm">{activeExp.duration}</p>
        <ul className="mt-5 space-y-3 md:max-h-80 md:overflow-auto md:pr-4">
          {activeExp.points.map((dotPoint, index) => (
            <Item key={index} text={dotPoint} classes="mt-2" />
          ))}
        </ul>
      </div>
    </div>
  );
}
