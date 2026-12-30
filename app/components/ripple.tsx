import { MouseEvent, useRef, useState } from "react";

export function RippleButton({
  id,
  text,
  isActive,
  onSelect,
}: {
  id: string;
  text: string;
  isActive: boolean;
  onSelect: () => void;
}) {
  const [coords, setCoords] = useState<{ x: number; y: number }>({
    x: -1,
    y: -1,
  });
  const [rippleCount, setRippleCount] = useState<number>(0);
  const rippleArray = useRef<number[]>([]);

  function triggerRipple(e: MouseEvent) {
    const element = e.currentTarget as HTMLElement;
    const boundingRect = element.getBoundingClientRect();
    setCoords({
      x: e.clientX - boundingRect.x,
      y: e.clientY - boundingRect.y,
    });
    const next = rippleCount + 1;
    setRippleCount(next);
    rippleArray.current.push(next);
    setTimeout(() => rippleArray.current.shift(), 300);
    onSelect();
  }

  return (
    <button
      id={id}
      type="button"
      role="tab"
      aria-selected={isActive}
      className={`relative h-12 shrink-0 overflow-hidden whitespace-nowrap px-4 py-3 text-left transition-colors active:text-teal-400 md:w-full ${
        isActive
          ? "border-b-2 border-teal-400 bg-cyan-400/10 text-teal-400 md:border-b-0"
          : "text-slate-400 hover:bg-cyan-400/5 hover:text-slate-200"
      }`}
      onClick={triggerRipple}
    >
      {rippleArray.current.map((num) => (
        <span
          key={num}
          aria-hidden="true"
          className="absolute block h-1 w-1 rounded-full bg-teal-400 motion-safe:animate-ripple"
          style={{
            top: coords.y,
            left: coords.x,
          }}
        />
      ))}
      <span className="relative z-10 font-mono text-sm">
        {text.toUpperCase()}
      </span>
    </button>
  );
}
