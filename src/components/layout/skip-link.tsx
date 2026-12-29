export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="fixed top-3 left-3 z-[100] -translate-y-24 border border-ink bg-accent px-4 py-2 font-mono text-xs font-medium text-ink uppercase transition-transform focus:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      Skip to content
    </a>
  );
}
