import { useEffect, useRef } from "react";
import { CaretDown, X } from "@phosphor-icons/react";
import HackathonFlowchart from "./HackathonFlowchart";

export default function HackathonStoryModal({ project, labels, onClose }) {
  const dialogRef = useRef(null);
  const startedOnBackdrop = useRef(false);
  const { story } = project;

  useEffect(() => {
    const dialog = dialogRef.current;
    const originalOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  const dismiss = () => {
    dialogRef.current.close();
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      lang="en"
      aria-labelledby="hackathon-story-title"
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onPointerDown={(event) => {
        startedOnBackdrop.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (startedOnBackdrop.current && event.target === event.currentTarget) dismiss();
      }}
      className="m-auto max-h-[min(44rem,calc(100dvh-2rem))] w-[calc(100%-2rem)] max-w-[38rem] flex-col overflow-hidden rounded-xl border border-nb-rule bg-nb-card text-nb-ink shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm open:flex"
    >
      <header className="flex shrink-0 items-start justify-between gap-4 border-b border-dashed border-nb-rule bg-nb-paper px-5 py-4 sm:px-7 sm:py-5">
        <div>
          <h2 id="hackathon-story-title" className="font-hand text-2xl leading-tight">
            {project.name}
          </h2>
          <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-nb-ink2">
            <span className="rounded border border-dashed border-nb-ink3 bg-nb-card px-2 py-0.5 font-semibold">
              {project.result}
            </span>
            <span>{project.role}</span>
          </div>
        </div>
        <button
          type="button"
          aria-label={labels.close}
          onClick={dismiss}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-nb-rule text-nb-ink2 transition-colors hover:border-nb-ink hover:text-nb-ink"
        >
          <X size={17} aria-hidden="true" />
        </button>
      </header>

      <div
        tabIndex={0}
        className="min-h-0 overflow-y-auto overscroll-contain px-5 py-5 text-sm leading-relaxed text-nb-ink2 focus-visible:outline focus-visible:-outline-offset-2 focus-visible:outline-nb-ink sm:px-7 sm:py-6"
      >
        <h3 id="hackathon-flowchart-title" className="mb-3 font-semibold text-nb-ink">
          {labels.technical}
        </h3>
        <HackathonFlowchart steps={story.flowchart} labelId="hackathon-flowchart-title" />

        <details className="group mt-3 rounded-md border border-nb-rule">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-3 font-semibold text-nb-ink focus-visible:outline focus-visible:-outline-offset-2 focus-visible:outline-nb-ink [&::-webkit-details-marker]:hidden">
            {labels.technicalDetails}
            <CaretDown size={15} aria-hidden="true" className="shrink-0 text-nb-ink3 group-open:rotate-180" />
          </summary>
          <ol className="list-decimal space-y-3 border-t border-dashed border-nb-rule py-3 pl-8 pr-4 marker:font-mono marker:text-nb-ink3">
            {story.technical.map((step) => (
              <li key={step.title} className="pl-1">
                <p className="font-semibold text-nb-ink">{step.title}</p>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </details>

        <p className="mt-5">{story.intro}</p>
        <div className="mt-5 rounded-r-md border-l-2 border-nb-ink bg-nb-paper px-4 py-3">
          <h3 className="mb-1 font-semibold text-nb-ink">{labels.contribution}</h3>
          <p>{story.contribution}</p>
        </div>

        <h3 className="mb-2 mt-5 font-semibold text-nb-ink">{labels.flow}</h3>
        <ol className="list-decimal space-y-2 rounded border border-dashed border-nb-rule bg-nb-paper py-3 pl-8 pr-4 marker:font-mono marker:text-nb-ink3">
          {story.flow.map((step) => <li key={step}>{step}</li>)}
        </ol>
        <ul aria-label="Tech stack" className="mt-4 flex flex-wrap gap-1.5 font-mono text-[11px]">
          {project.tech.map((tech) => (
            <li key={tech} className="rounded border border-nb-rule px-2 py-0.5">
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}
