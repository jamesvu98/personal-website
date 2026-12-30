import ExternalIcon from "~/assets/external-link.png";
import FolderSvg from "~/assets/folder-icon";
import GithubIcon from "~/assets/github.png";
import { projects } from "~/data";

export function ProjectCard({
  title,
  desc,
  stack,
  links,
}: (typeof projects)[number]) {
  return (
    <div className="flex flex-col rounded-xl bg-lightNavy p-6">
      <div className="flex items-center justify-between">
        <FolderSvg />
        <div className="flex items-center gap-3">
          {links.github && (
            <a
              href={links.github}
              className="h-7 w-7 transition-[filter] hover:hue-rotate-[-43deg]"
              target="_blank"
              rel="noreferrer"
              aria-label={`${title} GitHub repository`}
            >
              <img src={GithubIcon} alt="" width={28} height={28} />
            </a>
          )}
          {links.live && (
            <a
              href={links.live}
              className="h-7 w-7 transition-[filter] hover:hue-rotate-[-43deg]"
              target="_blank"
              rel="noreferrer"
              aria-label={`${title} live site`}
            >
              <img src={ExternalIcon} alt="" width={28} height={28} />
            </a>
          )}
        </div>
      </div>
      <h3 className="mt-6 text-xl font-semibold text-slate-300">{title}</h3>
      <p className="my-6 text-sm sm:my-8 sm:text-base">{desc}</p>
      <p className="mt-auto font-mono text-sm text-slate-500">
        {stack.join(", ")}
      </p>
    </div>
  );
}
