export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:border focus:border-ink/40 focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-accent-ink focus:uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      Skip to content
    </a>
  );
}
