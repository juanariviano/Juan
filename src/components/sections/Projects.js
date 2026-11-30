import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { projects } from "../../content";
import { cn, publicUrl } from "../../utils/utils";
import Reveal from "../motion/Reveal";
import ProjectReadmeModal from "../dialogs/ProjectReadmeModal";
import EmptyState from "../ui/EmptyState";
import SectionHeading from "../ui/SectionHeading";

const linkClass =
  "inline-flex min-h-9 items-center text-nb-ink2 underline decoration-dashed decoration-nb-rule underline-offset-4 transition-colors hover:text-nb-ink hover:decoration-nb-ink";

const items = projects.items.map((project) => ({
  ...project,
  tags: new Set(project.tech.map((technology) => technology.trim().toLowerCase()).filter(Boolean)),
}));

const technologyCounts = new Map();
for (const project of items) {
  for (const tag of project.tags) {
    technologyCounts.set(tag, (technologyCounts.get(tag) ?? 0) + 1);
  }
}

const filters = [
  ["", items.length],
  ...Array.from(technologyCounts).sort(
    ([first, firstCount], [second, secondCount]) => secondCount - firstCount || first.localeCompare(second)
  ),
];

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
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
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
          {project.tech.map((tech) => (
            <span key={tech} className="rounded border border-dashed border-nb-rule px-2 py-0.5">
              {tech}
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
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState("");
  const [readmeProject, setReadmeProject] = useState(null);

  const visible = filter ? items.filter((project) => project.tags.has(filter)) : items;

  return (
    <>
      <section
        id="projects"
        tabIndex={-1}
        aria-labelledby="proj-h"
        className="mx-auto max-w-[920px] px-6 pb-24 pt-6"
      >
        <SectionHeading id="proj-h" section={projects.section} />

        <Reveal delay={0.05}>
          <div
            role="group"
            aria-label="Filter projects by stack"
            className="mb-8 flex flex-wrap gap-1.5 sm:gap-2"
          >
            {filters.map(([id, count]) => {
              const active = id === filter;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(id)}
                  className={cn(
                    "relative inline-flex min-h-[36px] items-center rounded-full border border-dashed px-3 font-mono text-xs transition-colors sm:px-3.5",
                    active
                      ? "border-transparent text-nb-paper"
                      : "border-nb-rule text-nb-ink2 hover:border-solid hover:text-nb-ink"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId={reduce ? undefined : "filter-pill"}
                      className="absolute inset-[-1px] rounded-full bg-nb-ink"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">
                    {id || "all"} <span className="opacity-60">{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <AnimatePresence mode={reduce ? "sync" : "popLayout"}>
              {visible.map((project) => (
                <ProjectCard
                  key={project.name}
                  project={project}
                  onReadme={setReadmeProject}
                />
              ))}
            </AnimatePresence>
            {visible.length === 0 && (
              <EmptyState>nothing here yet for this filter.</EmptyState>
            )}
          </div>
        </Reveal>
      </section>

      <ProjectReadmeModal project={readmeProject} onClose={() => setReadmeProject(null)} />
    </>
  );
}
