import fs from "node:fs";
import path from "node:path";

export const RESUME_DOWNLOAD_FILENAME = "Shreyansh-Tripathi-Resume.pdf";
export const RESUME_PUBLIC_PATH = `/resume/${RESUME_DOWNLOAD_FILENAME}`;
export const RESUME_ASSET_RELATIVE_PATH = `public/resume/${RESUME_DOWNLOAD_FILENAME}`;

/**
 * Checks whether the verified resume PDF actually exists in public/resume/.
 * Prevents shipping a broken download link or fabricating a resume file.
 */
export function isResumeAvailable(): boolean {
  try {
    const filePath = path.join(
      process.cwd(),
      "public",
      "resume",
      RESUME_DOWNLOAD_FILENAME,
    );
    return fs.existsSync(filePath) && fs.statSync(filePath).isFile();
  } catch {
    return false;
  }
}
