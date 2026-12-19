import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { projects } from "../../content";
import { cn, publicUrl } from "../../utils/utils";
import Reveal from "../motion/Reveal";
import ProjectReadmeModal from "../dialogs/ProjectReadmeModal";
import EmptyState from "../ui/EmptyState";
import SectionHeading from "../ui/SectionHeading";

const linkClass =
  "inline-flex min-h-9 items-center text-nb-ink2 underline decoration-dashed decoration-nb-rule underline-offset-4 transition-colors hover:text-nb-ink hover:decoration-nb-ink";

function ProjectVideo({ project }) {
  const videoRef = useRef(null);
  const inView = useInView(videoRef, { amount: 0.25 });
  const reduce = useReducedMotion();
  const pausedByUser = useRef(false);
  const pausedByViewport = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!inView || reduce) {
      if (!video.paused) {
        pausedByViewport.current = true;
        video.pause();
      }
    } else if (!pausedByUser.current) {
      video.play().catch(() => {
        // The native controls are available when the browser blocks autoplay.
      });
    }
  }, [inView, reduce]);

  return (
    <video
      ref={videoRef}
      src={publicUrl(project.video)}
      poster={project.image ? publicUrl(project.image) : undefined}
      aria-label={`${project.name} demo video`}
      controls
      loop
      muted
      playsInline
      preload="none"
      onPlay={() => {
        pausedByUser.current = false;
      }}
      onPause={() => {
        if (!pausedByViewport.current) pausedByUser.current = true;
        pausedByViewport.current = false;
      }}
      className="block aspect-video w-full bg-nb-paper object-contain"
    />
  );
}

function ProjectCard({ project, onReadme }) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0 : 0.2 }}
      className={cn(
        "group relative flex min-w-0 flex-col gap-4 rounded-xl border border-nb-rule bg-nb-card p-4 shadow-card transition-shadow duration-300 hover:shadow-lift",
        !project.video && "md:col-span-2 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:items-center md:gap-6"
      )}
    >
      <span
        aria-hidden="true"
        className="tape z-10 -top-2 right-7 h-4 w-14 rotate-2"
      />

      <div className="rounded-lg border border-nb-rule bg-nb-paper p-1">
        <div className="relative overflow-hidden rounded-md border border-nb-rule">
          {project.video ? (
            <ProjectVideo project={project} />
          ) : project.image ? (
            <img
              src={publicUrl(project.image)}
              alt={`${project.name} screenshot`}
              loading="lazy"
              className="block aspect-video w-full object-cover object-top grayscale transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          ) : (
            <div className="hatch aspect-video w-full" aria-hidden="true" />
          )}
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col px-0.5">
        <h3 className="text-xl font-semibold tracking-tight">{project.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-nb-ink2">{project.description}</p>
        <div className="mt-3.5 flex flex-wrap gap-1.5 font-mono text-[10.5px] text-nb-ink2">
          {(project.badges ?? project.tech).map((badge) => (
            <span key={badge} className="rounded border border-dashed border-nb-rule px-2 py-0.5">
              {badge}
            </span>
          ))}
        </div>
        {(project.readme || project.github || project.live) && (
          <div className="mt-auto pt-3">
            <footer className="flex flex-wrap items-center gap-x-4 border-t border-dashed border-nb-rule pt-1 font-mono text-xs">
              {project.readme && (
                <button type="button" onClick={() => onReadme(project)} className={linkClass}>
                  readme
                </button>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  repo ↗
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(linkClass, "gap-1")}
                >
                  live <span aria-hidden="true">↗</span>
                </a>
              )}
            </footer>
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [readmeProject, setReadmeProject] = useState(null);

  return (
    <>
      <section
        id="projects"
        tabIndex={-1}
        aria-labelledby="proj-h"
        className="mx-auto max-w-[920px] px-6 pb-24 pt-6"
      >
        <SectionHeading id="proj-h" section={projects.section} />

        <Reveal delay={0.1}>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects.items.map((project) => (
              <ProjectCard
                key={project.name}
                project={project}
                onReadme={setReadmeProject}
              />
            ))}
            {projects.items.length === 0 && (
              <EmptyState>no projects yet.</EmptyState>
            )}
          </div>
        </Reveal>
      </section>

      <ProjectReadmeModal project={readmeProject} onClose={() => setReadmeProject(null)} />
    </>
  );
}
