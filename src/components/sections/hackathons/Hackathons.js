import { useState } from "react";
import { ArrowRight, ArrowUpRight, Code, FileText } from "@phosphor-icons/react";
import { hackathons } from "../../../content";
import { fillTemplate, publicUrl } from "../../../utils/utils";
import HackathonStoryModal from "./HackathonStoryModal";
import ProjectReadmeModal from "../../dialogs/ProjectReadmeModal";
import Reveal from "../../motion/Reveal";
import SectionHeading from "../../ui/SectionHeading";

const actionClass =
  "inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap underline-offset-4 transition-colors hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-9";
const linkClass = `${actionClass} text-nb-ink2 hover:text-nb-ink`;

const bulbPositions = Array.from({ length: 11 }, (_, index) => {
  const position = (index + 1) / 12;
  // Match the lower half of the ellipse used for the wire.
  const depth = 2 * Math.sqrt(position * (1 - position));
  return { position: `${position * 100}%`, depth };
});

function HackathonLights() {
  return (
    <div aria-hidden="true" className="hackathon-lights pointer-events-none -mt-3 mb-5 mx-1.5">
      <span className="tape -top-1.5 left-0 h-3 w-7 -rotate-[8deg]" />
      <span className="tape -top-1.5 right-0 h-3 w-7 rotate-[8deg]" />
      {bulbPositions.map(({ position, depth }) => (
        <span
          key={position}
          className="hackathon-light"
          style={{ "--light-position": position, "--light-depth": depth }}
        />
      ))}
    </div>
  );
}

export default function Hackathons() {
  const [storyProject, setStoryProject] = useState(null);
  const [readmeProject, setReadmeProject] = useState(null);

  return (
    <section
      id="hackathons"
      tabIndex={-1}
      aria-labelledby="hackathons-h"
      className="mx-auto max-w-[920px] px-6 pb-24 pt-6"
    >
      <SectionHeading id="hackathons-h" section={hackathons.section} />
      <HackathonLights />

      <div className="grid gap-5">
        {hackathons.items.map((project) => (
          <Reveal key={project.name} y={16}>
            <article className="group grid gap-4 rounded-xl border border-nb-rule bg-nb-card p-4 shadow-card transition-shadow duration-300 hover:shadow-lift sm:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)] sm:items-center sm:gap-6 sm:p-5">
              <div className="relative rounded-lg border border-nb-rule bg-nb-paper p-1">
                <div className="overflow-hidden rounded-md border border-nb-rule">
                  <img
                    src={publicUrl(project.image)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="block aspect-[2/1] w-full object-contain transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
                  />
                </div>
                <span aria-hidden="true" className="tape -top-2 right-4 h-3.5 w-12 -rotate-3" />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                  <div>
                    <h3 className="text-[23px] font-semibold leading-tight tracking-tight">{project.name}</h3>
                    <p className="mt-1.5 font-mono text-xs text-nb-ink2">{project.role}</p>
                  </div>
                  <span className="mt-0.5 -rotate-2 whitespace-nowrap rounded-[3px] border border-dashed border-nb-ink3 bg-nb-paper px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wide text-nb-ink2">
                    {project.result}
                  </span>
                </div>
                <p className="mt-3 max-w-[50ch] text-sm leading-relaxed text-nb-ink2">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 border-t border-dashed border-nb-rule pt-1.5 font-mono text-xs sm:gap-x-5">
                  <button
                    type="button"
                    aria-label={fillTemplate(hackathons.storyLabels.open, project)}
                    aria-haspopup="dialog"
                    onClick={(event) => {
                      event.currentTarget.focus();
                      setStoryProject(project);
                    }}
                    className={`${actionClass} font-semibold text-[color:var(--nb-story-accent)]`}
                  >
                    {hackathons.storyLabels.action}
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>
                  <button type="button" onClick={() => setReadmeProject(project)} className={linkClass}>
                    <FileText size={14} aria-hidden="true" /> readme
                  </button>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className={`${linkClass} sm:ml-auto`}>
                    <Code size={15} aria-hidden="true" /> github
                  </a>
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      live demo <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {storyProject && (
        <HackathonStoryModal
          project={storyProject}
          labels={hackathons.storyLabels}
          onClose={() => setStoryProject(null)}
        />
      )}
      <ProjectReadmeModal project={readmeProject} onClose={() => setReadmeProject(null)} />
    </section>
  );
}
