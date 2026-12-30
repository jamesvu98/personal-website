import {
  type ComponentPropsWithRef,
  type MouseEvent,
  useRef,
  useState,
} from "react";

type Ripple = {
  id: number;
  x: number;
  y: number;
};

export function RippleButton({
  className = "",
  onClick,
  children,
  type = "button",
  ...props
}: ComponentPropsWithRef<"button">) {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const nextIdRef = useRef(0);

  function handleClick(e: MouseEvent<HTMLButtonElement>) {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.detail === 0 ? rect.width / 2 : e.clientX - rect.left;
      const y = e.detail === 0 ? rect.height / 2 : e.clientY - rect.top;
      const id = ++nextIdRef.current;
      setRipples((prev) => [...prev, { id, x, y }]);
    }
    onClick?.(e);
  }

  return (
    <button
      {...props}
      type={type}
      className={
        className
          ? `relative overflow-hidden ${className}`
          : "relative overflow-hidden"
      }
      onClick={handleClick}
    >
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          aria-hidden="true"
          className="pointer-events-none absolute block h-1 w-1 rounded-full bg-teal-400 motion-safe:animate-ripple"
          style={{
            top: ripple.y,
            left: ripple.x,
          }}
          onAnimationEnd={() =>
            setRipples((prev) => prev.filter((item) => item.id !== ripple.id))
          }
        />
      ))}
      <span className="relative z-10">{children}</span>
    </button>
  );
}
