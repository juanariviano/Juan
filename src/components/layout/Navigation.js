import { useRef, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { site } from "../../content";
import useClock from "../../hooks/useClock";
import useScrolled from "../../hooks/useScrolled";
import { cn } from "../../utils/utils";
import PulseDot from "../ui/PulseDot";
import ThemeToggle from "../ui/ThemeToggle";

const MORPH = "transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]";

export default function Navigation() {
  const scrolled = useScrolled();
  const time = useClock(site.clock.timeZone);
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const pendingLink = useRef(null);

  function followMobileLink(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const { hash } = event.currentTarget;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;

    event.preventDefault();
    pendingLink.current = { hash, target };
    setOpen(false);
  }

  function scrollToPendingSection() {
    if (!pendingLink.current) return;

    const { hash, target } = pendingLink.current;
    pendingLink.current = null;

    if (window.location.hash !== hash) window.history.pushState(null, "", hash);
    target.focus({ preventScroll: true });
    target.scrollIntoView();
  }

  return (
    <header className={cn("sticky top-0 z-50 px-4 pt-4 sm:px-6", MORPH, scrolled ? "sm:pt-3" : "sm:pt-5")}>
      <nav
        aria-label="Primary"
        className={cn(
          "mx-auto flex items-center justify-between gap-4 rounded-full border py-1.5",
          MORPH,
          scrolled || open
            ? "max-w-[740px] border-nb-rule bg-nb-nav pl-5 pr-1.5 shadow-[0_10px_30px_-14px_var(--nb-shadow)] backdrop-blur-xl"
            : "max-w-[920px] border-transparent bg-transparent pl-1 pr-0 sm:py-2"
        )}
      >
        <div className="hidden gap-3.5 font-mono text-[12.5px] sm:flex md:gap-5">
          {site.nav.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="py-1.5 text-nb-ink2 transition-colors hover:text-nb-ink"
            >
              {link.label}
            </a>
          ))}
        </div>

        <span className="inline-flex items-center gap-2 whitespace-nowrap font-mono text-[11.5px] text-nb-ink2 sm:ml-auto">
          <PulseDot />
          {time} {site.clock.label}
          <span className="max-[380px]:hidden sm:max-md:hidden">· {site.clock.city}</span>
        </span>

        <div className="ml-auto flex items-center gap-1.5 sm:ml-0">
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => {
              pendingLink.current = null;
              setOpen((v) => !v);
            }}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-nb-ink2 hover:text-nb-ink sm:hidden"
          >
            {open ? <X size={19} /> : <List size={19} />}
          </button>
        </div>
      </nav>

      <AnimatePresence onExitComplete={scrollToPendingSection}>
        {open && (
          <motion.div
            id="mobile-nav"
            className="absolute inset-x-4 top-full mx-auto mt-2 max-w-[740px] overflow-hidden rounded-3xl border border-nb-rule bg-nb-nav backdrop-blur-xl sm:hidden"
            initial={reduce ? false : { opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            transition={{ duration: reduce ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex max-h-[calc(100dvh-6rem)] flex-col overflow-y-auto p-2 font-mono text-sm">
              {site.nav.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={followMobileLink}
                  className="rounded-2xl px-4 py-3 text-nb-ink2 transition-colors hover:bg-nb-paper hover:text-nb-ink"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
