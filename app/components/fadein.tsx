import { ReactNode, useEffect, useRef, useState } from "react";

const observerCallbacks = new WeakMap<Element, () => void>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver() {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const onIntersect = observerCallbacks.get(entry.target);
          if (onIntersect) {
            onIntersect();
            observerCallbacks.delete(entry.target);
          }
          observer.unobserve(entry.target);
        }
      }
    });
  }
  return sharedObserver;
}

export function FadeIn({ children }: { children: ReactNode }) {
  const [show, setShow] = useState(false);
  const fadeInRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = fadeInRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = getSharedObserver();
    observerCallbacks.set(el, () => setShow(true));
    observer.observe(el);

    return () => {
      observerCallbacks.delete(el);
      observer.unobserve(el);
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
