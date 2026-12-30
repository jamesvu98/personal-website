import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

const SECTION_ITEMS = [
  { label: "Home", hash: "" },
  { label: "About", hash: "about" },
  { label: "Experience", hash: "experience" },
  { label: "Projects", hash: "projects" },
] as const;

export function NavBar() {
  const lastScrollY = useRef(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    function handleScroll() {
      const currentY = window.scrollY;
      if (currentY <= 64) {
        setShow(true);
      } else if (currentY > lastScrollY.current) {
        setShow(false);
      } else {
        setShow(true);
      }
      lastScrollY.current = currentY;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-10 w-full bg-navy/85 shadow-xl shadow-black/10 backdrop-blur transition-transform duration-150 ease-linear focus-within:translate-y-0 ${show ? "translate-y-0" : "-translate-y-full"}`}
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
