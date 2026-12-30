import { ReactNode, useEffect, useRef, useState } from "react";

export function FadeIn({ children }: { children: ReactNode }) {
  const [show, setShow] = useState(false);
  const fadeInRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = fadeInRef.current;
    if (!el) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      }
    });

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={fadeInRef}
      className={`${
        show
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
      } motion-safe:transition-[transform,opacity] motion-safe:duration-700`}
    >
      {children}
    </div>
  );
}
