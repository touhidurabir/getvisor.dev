/**
 * The menu-bar icon's four states, in order. The drawing on "The menu bar"
 * page (src/components/docs/MenuBar.tsx) and the llms-full.txt export both
 * read them.
 */
export const menuBarStates = [
  { name: "Normal", text: "Every process is running or stopped on purpose." },
  { name: "Hollow badge", text: "Something is starting, stopping or retrying (STARTING, STOPPING or BACKOFF)." },
  { name: "Filled badge", text: "A process can’t start (FATAL), one exited with a code its config doesn’t expect, or supervisord isn’t answering." },
  { name: "Ring alone", text: "Visor hasn’t heard from supervisord yet." },
] as const;
