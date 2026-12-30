import GithubIcon from "~/assets/github.png";
import LinkedInIcon from "~/assets/linkedin.png";

const SOCIAL_LINKS = [
  {
    href: "https://github.com/jamesvu98",
    icon: GithubIcon,
    label: "GitHub profile",
  },
  {
    href: "https://www.linkedin.com/in/james-v-383427120/",
    icon: LinkedInIcon,
    label: "LinkedIn profile",
  },
] as const;

export function ExternalLinks() {
  return (
    <>
      <aside
        aria-label="Social links"
        className="fixed bottom-0 left-8 hidden flex-col items-center overflow-hidden xl:left-12 xl:flex"
      >
        <ul className="flex flex-col items-center gap-4">
          {SOCIAL_LINKS.map((link) => (
            <li
              key={link.label}
              className="h-9 w-9 transition-[filter] hover:hue-rotate-[-43deg]"
            >
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={link.label}
              >
                <img src={link.icon} alt="" width={36} height={36} />
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-4 h-32 w-[2px] rounded-full bg-slate-300/30" />
      </aside>

      <footer className="flex w-full justify-center pb-10 xl:hidden">
        <ul className="flex items-center gap-6" aria-label="Social links">
          {SOCIAL_LINKS.map((link) => (
            <li
              key={link.label}
              className="h-8 w-8 transition-[filter] hover:hue-rotate-[-43deg]"
            >
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={link.label}
              >
                <img src={link.icon} alt="" width={32} height={32} />
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </>
  );
}
