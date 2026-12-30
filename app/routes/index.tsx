import { createFileRoute } from "@tanstack/react-router";
import { NavBar } from "~/components/navbar";
import { FadeIn } from "~/components/fadein";
import { Section } from "~/components/section";
import { projects, technologies } from "~/data";
import { WorkExperience } from "~/components/work-exp";
import { Item } from "~/components/list-item";
import { ProjectCard } from "~/components/project-card";
import { ExternalLinks } from "~/components/links";
import EmailIcon from "~/assets/email.png";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="flex min-h-dvh flex-col items-center">
      <NavBar />
      <main className="w-full max-w-4xl px-6 pb-16 sm:px-10 md:px-16 md:pb-24">
        <section className="flex min-h-dvh flex-col items-center justify-center py-20 text-slate-50">
          <div>
            <h1 className="overflow-hidden whitespace-nowrap text-center text-hero font-bold text-blue-300 motion-safe:animate-type">
              Hi, I&apos;m <span className="text-teal-400">James.</span>
            </h1>
          </div>
          <FadeIn>
            <p className="mt-8 max-w-2xl text-center text-base text-slate-400 sm:mt-12 sm:text-xl">
              I&apos;m a Platform Engineer from Sydney, Australia. I am
              passionate about building and maintaining large-scale distributed
              systems in the cloud.
            </p>
          </FadeIn>
          <FadeIn>
            <a
              href="mailto:jamesvu1998@gmail.com"
              className="mt-8 flex items-center gap-4 rounded-lg border-2 border-teal-400 px-6 py-4 text-lg font-semibold duration-200 hover:bg-teal-100/10 sm:mt-10 sm:py-5 sm:text-xl"
            >
              <img
                className="h-7 w-7 sm:h-8 sm:w-8"
                src={EmailIcon}
                alt=""
                width={32}
                height={32}
              />
              Say hi!
            </a>
          </FadeIn>
        </section>

        <FadeIn>
          <Section htmlId="about" number={1} title="About me">
            <p>
              Hello! I&apos;m James, a <b>Software / Platform Engineer</b> at{" "}
              <b className="text-teal-400">
                <a
                  href="https://www.macquarie.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  Macquarie Group
                </a>
              </b>
              , where I build event-driven cloud platforms, developer tooling,
              and high-performance Go services on AWS. I started my career in
              data analytics at the ATO before moving into cloud and platform
              engineering at Zip Co and now Macquarie.
            </p>
            <p className="mt-4">
              Most of my day-to-day sits across distributed systems,
              multi-account AWS governance, FinOps, observability, and more
              recently AI platform tooling. I use this site as a space to
              experiment with web development, showcase projects, and keep
              technical references I like to revisit.
            </p>
            <p className="mt-4">
              Here are some technologies I&apos;ve been working with recently:
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-y-1 sm:grid-cols-2 md:w-2/3">
              {technologies.map((skill) => (
                <Item key={skill} text={skill} classes="font-mono" />
              ))}
            </ul>
          </Section>
        </FadeIn>

        <FadeIn>
          <Section htmlId="experience" number={2} title="Where I've worked">
            <WorkExperience />
          </Section>
        </FadeIn>

        <FadeIn>
          <Section htmlId="projects" number={3} title="Some things I've built">
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard
                  key={project.title}
                  title={project.title}
                  desc={project.desc}
                  stack={project.stack}
                  links={project.links}
                />
              ))}
            </div>
          </Section>
        </FadeIn>
      </main>
      <ExternalLinks />
    </div>
  );
}
