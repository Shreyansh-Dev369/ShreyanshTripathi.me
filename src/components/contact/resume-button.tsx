import { Download, FileClock } from "lucide-react";
import { RESUME_DOWNLOAD_FILENAME, RESUME_PUBLIC_PATH } from "@/lib/resume";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ResumeButtonProps = {
  available: boolean;
  surface?: "light" | "dark";
  className?: string;
};

/**
 * Renders a real PDF download link only when public/resume/Shreyansh-Tripathi-Resume.pdf
 * exists. Otherwise renders an honest unavailable state instead of a 404 link.
 */
export function ResumeButton({
  available,
  surface = "light",
  className,
}: ResumeButtonProps) {
  if (available) {
    return (
      <a
        href={RESUME_PUBLIC_PATH}
        download={RESUME_DOWNLOAD_FILENAME}
        className={cn(
          buttonVariants({
            variant: surface === "dark" ? "accent" : "primary",
            size: "md",
          }),
          className,
        )}
      >
        <Download className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        <span>Download Resume (PDF)</span>
      </a>
    );
  }

  return (
    <div
      className={cn(
        "inline-flex min-h-[44px] items-center gap-2.5 rounded-[2px] border border-dashed px-4 py-2 text-xs",
        surface === "dark"
          ? "border-paper/30 bg-paper/[0.03] text-ink-on-dark-muted"
          : "border-rule-strong/35 bg-paper-subtle/70 text-ink-muted",
        className,
      )}
      role="status"
    >
      <FileClock className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      <span className="font-mono tracking-[0.03em] uppercase">
        Resume PDF — Pending upload
      </span>
    </div>
  );
}
