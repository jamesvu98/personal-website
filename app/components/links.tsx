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

function SocialLinkList({
  listClassName,
  itemClassName,
  iconSize,
  ariaLabel,
}: {
  listClassName: string;
  itemClassName: string;
  iconSize: number;
  ariaLabel?: string;
}) {
  return (
    <ul className={listClassName} aria-label={ariaLabel}>
      {SOCIAL_LINKS.map((link) => (
        <li
          key={link.label}
          className={`${itemClassName} transition-[filter] hover:hue-rotate-[-43deg]`}
        >
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            aria-label={link.label}
          >
            <img src={link.icon} alt="" width={iconSize} height={iconSize} />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function ExternalLinks() {
  return (
    <>
      <aside
        aria-label="Social links"
        className="fixed bottom-0 left-8 hidden flex-col items-center overflow-hidden xl:left-12 xl:flex"
      >
        <SocialLinkList
          listClassName="flex flex-col items-center gap-4"
          itemClassName="h-9 w-9"
          iconSize={36}
        />
        <div className="mt-4 h-32 w-[2px] rounded-full bg-slate-300/30" />
      </aside>

      <footer className="flex w-full justify-center pb-10 xl:hidden">
        <SocialLinkList
          listClassName="flex items-center gap-6"
          itemClassName="h-8 w-8"
          iconSize={32}
          ariaLabel="Social links"
        />
      </footer>
    </>
  );
}
