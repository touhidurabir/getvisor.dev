/**
 * The app screenshots in the docs, one light and one dark file each, in
 * public/docs/shots/<name>-<theme>.<ext>. They are real Visor windows, taken
 * from the Playwright server-mode build against the sample sandbox (see the
 * README). Width and height are the CSS size the window was captured at; the
 * files are twice that, for sharp text on high-density screens.
 */

export type ShotName =
  | "popover"
  | "dashboard"
  | "config-explain"
  | "config-editor"
  | "resources"
  | "doctor"
  | "issues"
  | "activity"
  | "remote-servers"
  | "mcp"
  | "mcp-ask"
  | "doctor-remote-only"
  | "remote-only"
  | "popover-remote-only";

type ShotInfo = { width: number; height: number; ext: "png" | "webp" };

export const shots: Record<ShotName, ShotInfo> = {
  popover: { width: 360, height: 560, ext: "webp" },
  dashboard: { width: 1280, height: 800, ext: "webp" },
  "config-explain": { width: 1280, height: 800, ext: "webp" },
  doctor: { width: 1280, height: 800, ext: "webp" },
  issues: { width: 1280, height: 800, ext: "webp" },
  "config-editor": { width: 1280, height: 800, ext: "webp" },
  resources: { width: 1280, height: 800, ext: "webp" },
  activity: { width: 1280, height: 800, ext: "webp" },
  "remote-servers": { width: 1280, height: 800, ext: "webp" },
  mcp: { width: 1280, height: 800, ext: "webp" },
  "mcp-ask": { width: 1280, height: 800, ext: "webp" },
  "doctor-remote-only": { width: 1280, height: 800, ext: "webp" },
  "remote-only": { width: 1280, height: 800, ext: "webp" },
  "popover-remote-only": { width: 360, height: 560, ext: "webp" },
};

export function shotSrc(name: ShotName, theme: "light" | "dark"): string {
  return `/docs/shots/${name}-${theme}.${shots[name].ext}`;
}

/** The small copy the docs home's cards show; `npm run shots:thumbs` makes them. */
export function thumbSrc(name: ShotName, theme: "light" | "dark"): string {
  return `/docs/shots/thumbs/${name}-${theme}.webp`;
}
