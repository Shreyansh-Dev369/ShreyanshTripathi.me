"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { homepageSections, siteConfig } from "@/data/site";
import { ScrollProgressRail } from "@/components/animations/scroll-progress-rail";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const desktopNavSections = homepageSections.filter(
  (section) => section.id !== "hero" && section.id !== "contact",
);

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isProjectPage = pathname.startsWith("/projects");
  const isExperiencePage = pathname.startsWith("/experience");
  const isContactPage = pathname.startsWith("/contact");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("hero");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const liveIds = homepageSections.filter((s) => s.status === "live").map((s) => s.id);
    const targets = liveIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0]?.target.id;
        if (top) setActiveId(top);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.1, 0.25, 0.5] },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 h-16 w-full border-b bg-paper/82 backdrop-blur-lg transition-colors duration-200",
        scrolled || menuOpen ? "border-rule-strong/30" : "border-rule",
      )}
    >
      <div className="editorial-container flex h-full items-center justify-between gap-3 px-5 sm:px-8 lg:px-12">
        <a
          href={isHome ? "#hero" : "/#hero"}
          onClick={closeMenu}
          className="group inline-flex min-h-[44px] shrink-0 items-center gap-2.5 text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          <span
            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] border border-ink/40 bg-accent font-mono text-[9px] font-bold text-accent-ink transition-transform duration-200 group-hover:scale-105"
            aria-hidden="true"
          >
            ST
          </span>
          <span className="font-display text-[15px] font-semibold tracking-[-0.02em] sm:text-base">
            {siteConfig.name}
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 lg:flex xl:gap-6"
        >
          {desktopNavSections.map((section) => {
            const isActive =
              (isHome && activeId === section.id) ||
              (isProjectPage && section.id === "work") ||
              (isExperiencePage && section.id === "experience");

            return (
              <a
                key={section.id}
                href={isHome ? `#${section.id}` : `/#${section.id}`}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "group relative inline-flex min-h-[40px] items-center gap-1.5 font-mono text-[11px] tracking-[0.06em] whitespace-nowrap uppercase transition-colors",
                  isActive ? "text-ink" : "text-ink-muted hover:text-ink",
                )}
              >
                <span
                  className={cn("text-[10px]", isActive ? "text-ink" : "text-ink-subtle")}
                >
                  {section.index}
                </span>
                <span>{section.navLabel}</span>
                {isActive ? (
                  <motion.span
                    layoutId="header-nav-underline"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 34 }
                    }
                    aria-hidden="true"
                    className="absolute right-0 bottom-1.5 left-0 h-[1.5px] bg-accent"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-1.5 left-0 h-[1.5px] origin-left scale-x-0 bg-ink/40 transition-transform duration-200 group-hover:scale-x-100"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Compact theme switch on mobile/sm, labeled switch on xl */}
          <ThemeToggle compact className="xl:hidden" />
          <ThemeToggle className="hidden xl:inline-flex" />

          <a
            href={
              isHome ? "#contact" : isContactPage ? "#contact-page-title" : "/#contact"
            }
            aria-label="Jump to direct contact channels"
            className={cn(
              buttonVariants({
                variant:
                  isContactPage || (isHome && activeId === "contact")
                    ? "accent"
                    : "primary",
                size: "pill",
              }),
              "hidden sm:inline-flex",
            )}
          >
            <span>Connect</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-[3px] border border-rule-strong/30 bg-paper-elevated/60 text-ink transition-colors hover:bg-paper-subtle lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-rule bg-paper lg:hidden"
          >
            <div className="editorial-container flex min-h-full flex-col justify-between px-5 py-8 sm:px-8">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <p className="type-meta text-ink-subtle">Homepage Index (01–07)</p>
                  <ThemeToggle />
                </div>
                <ol className="divide-y divide-rule border-y border-rule">
                  {homepageSections.map((section) => {
                    const isCurrent =
                      (isHome && activeId === section.id) ||
                      (isProjectPage && section.id === "work") ||
                      (isExperiencePage && section.id === "experience") ||
                      (isContactPage && section.id === "contact");

                    return (
                      <li key={section.id}>
                        <a
                          href={isHome ? `#${section.id}` : `/#${section.id}`}
                          onClick={closeMenu}
                          aria-current={isCurrent ? "true" : undefined}
                          className="flex min-h-[56px] items-center justify-between gap-4 py-3 text-ink transition-colors hover:text-ink-muted"
                        >
                          <span className="flex items-baseline gap-4">
                            <span className="type-meta text-ink-subtle">
                              [{section.index}]
                            </span>
                            <span className="font-display text-2xl font-semibold tracking-[-0.02em]">
                              {section.navLabel}
                            </span>
                          </span>
                          {isCurrent ? (
                            <span className="type-meta bg-accent px-1.5 py-0.5 text-accent-ink">
                              Here
                            </span>
                          ) : (
                            <span className="type-meta text-ink-subtle">Jump</span>
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="mt-10 border-t border-rule pt-6">
                <a
                  href={`mailto:${siteConfig.email}`}
                  onClick={closeMenu}
                  className={cn(
                    buttonVariants({ variant: "primary", size: "lg" }),
                    "w-full justify-between",
                  )}
                >
                  <span>Email directly</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-muted">
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline decoration-rule-strong/50 underline-offset-4 hover:text-ink"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline decoration-rule-strong/50 underline-offset-4 hover:text-ink"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
      <ScrollProgressRail />
    </header>
  );
}
