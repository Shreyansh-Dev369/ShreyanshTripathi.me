export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:border focus:border-ink focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-medium focus:text-ink focus:uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      Skip to content
    </a>
  );
}
