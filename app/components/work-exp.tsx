import { type KeyboardEvent, useId, useRef, useState } from "react";
import { RippleButton } from "./ripple";
import { workExperience } from "~/data";
import { Item } from "./list-item";

const TAB_HEIGHT_REM = 3;

export function WorkExperience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeExp = workExperience[activeIndex];

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = workExperience.length;
    let nextIndex: number | null = null;

    switch (e.key) {
      case "ArrowDown":
      case "ArrowRight":
        nextIndex = (index + 1) % count;
        break;
      case "ArrowUp":
      case "ArrowLeft":
        nextIndex = (index - 1 + count) % count;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = count - 1;
        break;
      default:
        return;
    }

    e.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <div className="mt-4 flex flex-col gap-6 md:grid md:grid-cols-[minmax(140px,1fr)_2px_4fr] md:gap-0">
      <div
        role="tablist"
        aria-label="Employers"
        className="flex overflow-x-auto border-b-2 border-slate-700 md:flex-col md:overflow-visible md:border-b-0"
      >
        {workExperience.map((exp, index) => {
          const isActive = activeIndex === index;
          const tabId = `${baseId}-tab-${exp.id}`;
          const panelId = `${baseId}-panel-${exp.id}`;

          return (
            <RippleButton
              key={exp.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={panelId}
              tabIndex={isActive ? 0 : -1}
              className={`h-12 shrink-0 whitespace-nowrap px-4 py-3 text-left font-mono text-sm transition-colors active:text-teal-400 md:w-full ${
                isActive
                  ? "border-b-2 border-teal-400 bg-cyan-400/10 text-teal-400 md:border-b-0"
                  : "text-slate-400 hover:bg-cyan-400/5 hover:text-slate-200"
              }`}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            >
              {exp.company.toUpperCase()}
            </RippleButton>
          );
        })}
      </div>

      <div
        aria-hidden="true"
        className="hidden h-12 rounded-full bg-teal-400 transition-transform duration-300 md:block"
        style={{
          transform: `translateY(calc(${TAB_HEIGHT_REM}rem * ${activeIndex}))`,
        }}
      />

      <div
        id={`${baseId}-panel-${activeExp.id}`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${activeExp.id}`}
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
            {activeExp.company}
            <span className="absolute bottom-0 left-0 h-[3px] w-full scale-x-0 bg-teal-400 transition-transform duration-300 group-hover:scale-x-100" />
          </a>
        </h3>
        <p className="mt-2 font-mono text-sm">{activeExp.duration}</p>
        <ul className="mt-5 space-y-3 md:max-h-80 md:overflow-auto md:pr-4">
          {activeExp.points.map((dotPoint, index) => (
            <Item key={`${activeExp.id}-${index}`} text={dotPoint} />
          ))}
        </ul>
      </div>
    </div>
  );
}
