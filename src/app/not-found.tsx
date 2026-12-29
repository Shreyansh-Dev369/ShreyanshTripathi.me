import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/header";
import { SiteFooter } from "@/components/layout/site-footer";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <section
          aria-labelledby="not-found-heading"
          className="bg-paper-grid border-b border-rule bg-paper"
        >
          <div className="editorial-container px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
            <span className="inline-flex items-center border border-ink/30 bg-accent px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.06em] text-accent-ink uppercase">
              Error 404
            </span>

            <h1
              id="not-found-heading"
              className="mt-6 font-display text-[clamp(2.5rem,7vw,5rem)] leading-[0.98] font-bold tracking-[-0.04em] text-ink"
            >
              Page not found
            </h1>

            <p className="mt-5 max-w-[52ch] text-base leading-[1.7] text-ink-muted sm:text-lg">
              The route you requested does not exist or may have moved. Head back to the
              homepage index or browse the featured case studies below.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className={cn(buttonVariants({ variant: "primary", size: "lg" }))}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Return to homepage</span>
              </Link>
              <Link
                href="/#work"
                className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
              >
                <span>Selected Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className={cn(buttonVariants({ variant: "ghost", size: "lg" }))}
              >
                <span>Contact</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
