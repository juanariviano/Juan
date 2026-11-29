import { ArrowDown } from "@phosphor-icons/react";
import { cn } from "../../../utils/utils";

const nodeClass = "rounded-md border border-nb-rule px-3 py-2 text-center text-[13px] leading-snug";

export default function HackathonFlowchart({ steps, labelId }) {
  return (
    // Safari needs an explicit role when a list has no visible markers.
    // eslint-disable-next-line jsx-a11y/no-redundant-roles
    <ol
      role="list"
      aria-labelledby={labelId}
      className="rounded-lg border border-dashed border-nb-rule bg-nb-paper p-3 sm:p-4"
    >
      {steps.map(({ label, branches }, index) => (
        <li key={label}>
          {index > 0 && (
            <ArrowDown size={15} aria-hidden="true" className="mx-auto my-0.5 text-nb-ink3" />
          )}
          <p
            className={cn(
              nodeClass,
              "mx-auto max-w-[23rem] font-semibold",
              branches && "border-dashed",
              index === steps.length - 1 ? "bg-nb-ink text-nb-paper" : "bg-nb-card text-nb-ink"
            )}
          >
            {label}
          </p>
          {branches && (
            <>
              <span aria-hidden="true" className="mx-auto block h-2 w-px bg-nb-ink3 opacity-60" />
              {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
              <ul role="list" className="mx-auto grid max-w-[27rem] grid-cols-2">
                {branches.map(({ condition, label: outcome }) => (
                  <li
                    key={condition}
                    className={cn(
                      "relative flex min-w-0 flex-col items-center px-1.5",
                      "before:absolute before:top-0 before:w-1/2 before:border-t before:border-nb-ink3 before:opacity-60",
                      "after:absolute after:bottom-0 after:w-1/2 after:border-b after:border-nb-ink3 after:opacity-60",
                      "first:before:right-0 first:after:right-0 last:before:left-0 last:after:left-0"
                    )}
                  >
                    <span aria-hidden="true" className="h-2 w-px bg-nb-ink3 opacity-60" />
                    <span className="py-0.5 font-mono text-xs font-semibold text-nb-ink2">{condition}</span>
                    <p className={cn(nodeClass, "flex w-full flex-1 items-center justify-center bg-nb-card text-nb-ink2")}>
                      {outcome}
                    </p>
                    <span aria-hidden="true" className="h-2 w-px bg-nb-ink3 opacity-60" />
                  </li>
                ))}
              </ul>
            </>
          )}
        </li>
      ))}
    </ol>
  );
}
