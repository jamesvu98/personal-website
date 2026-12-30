import { Link } from "@tanstack/react-router";
import { type MouseEvent, useEffect, useRef, useState } from "react";

const SECTION_ITEMS = [
  { label: "Home", hash: "" },
  { label: "About", hash: "about" },
  { label: "Experience", hash: "experience" },
  { label: "Projects", hash: "projects" },
] as const;

const SCROLL_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
  " ",
]);

export function NavBar() {
  const lastScrollY = useRef(0);
  const lockVisibleRef = useRef(false);
  const unlockTimerRef = useRef<number | null>(null);
  const [show, setShow] = useState(true);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    function unlock() {
      lockVisibleRef.current = false;
      if (unlockTimerRef.current !== null) {
        window.clearTimeout(unlockTimerRef.current);
        unlockTimerRef.current = null;
      }
    }

    function scheduleUnlock() {
      if (unlockTimerRef.current !== null) {
        window.clearTimeout(unlockTimerRef.current);
      }
      unlockTimerRef.current = window.setTimeout(unlock, 150);
    }

    function handleScroll() {
      const currentY = window.scrollY;
      if (lockVisibleRef.current) {
        lastScrollY.current = currentY;
        scheduleUnlock();
        return;
      }

      if (currentY <= 64) {
        setShow(true);
      } else if (currentY > lastScrollY.current) {
        setShow(false);
      } else {
        setShow(true);
      }
      lastScrollY.current = currentY;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (SCROLL_KEYS.has(event.key)) {
        unlock();
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("scrollend", unlock, { passive: true });
    window.addEventListener("wheel", unlock, { passive: true });
    window.addEventListener("touchmove", unlock, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      unlock();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scrollend", unlock);
      window.removeEventListener("wheel", unlock);
      window.removeEventListener("touchmove", unlock);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function handleNavClick() {
    lockVisibleRef.current = true;
    setShow(true);
    if (unlockTimerRef.current !== null) {
      window.clearTimeout(unlockTimerRef.current);
    }
    unlockTimerRef.current = window.setTimeout(() => {
      lockVisibleRef.current = false;
      unlockTimerRef.current = null;
    }, 150);
  }

  function handleSectionClick(
    event: MouseEvent<HTMLAnchorElement>,
    hash: string,
  ) {
    handleNavClick();

    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    if (window.location.pathname !== "/") {
      return;
    }

    const targetHash = hash ? `#${hash}` : "";
    if (window.location.hash === targetHash) {
      event.preventDefault();
      if (hash) {
        document.getElementById(hash)?.scrollIntoView();
      } else {
        window.scrollTo({ top: 0 });
      }
    }
  }

  return (
    <header
      className={`fixed left-0 top-0 z-10 w-full bg-navy/85 shadow-xl shadow-black/10 backdrop-blur transition-transform duration-150 ease-linear has-[:focus-visible]:translate-y-0 ${show ? "translate-y-0" : "-translate-y-full"}`}
    >
      <nav
        aria-label="Primary"
        className="flex items-center justify-center px-4 py-4 sm:justify-end sm:px-8 sm:py-5"
      >
        <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-50 sm:gap-x-6 sm:text-sm md:text-base">
          {SECTION_ITEMS.map((item, index) => (
            <li key={item.label} className="font-mono">
              <Link
                to="/"
                hash={item.hash || undefined}
                onClick={(event) => handleSectionClick(event, item.hash)}
                className="transition-colors hover:text-teal-400"
              >
                <span className="hidden text-teal-400 sm:inline">
                  {String(index).padStart(2, "0")}.{" "}
                </span>
                {item.label}
              </Link>
            </li>
          ))}
          <li className="font-mono">
            <Link
              to="/references"
              onClick={handleNavClick}
              className="transition-colors hover:text-teal-400"
              activeProps={{ className: "text-teal-400" }}
            >
              <span className="hidden text-teal-400 sm:inline">
                {String(SECTION_ITEMS.length).padStart(2, "0")}.{" "}
              </span>
              References
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
