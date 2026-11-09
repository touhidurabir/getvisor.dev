import { useId } from "react";

type Props = {
  size: number;
  className?: string;
};

/**
 * The Pulse mark: iridescent ring, glass disc and the pulse line. The only
 * place the ring gradient is used. Decorative, so it is hidden from
 * assistive tech; the text next to it carries the name.
 */
export function PulseMark({ size, className }: Props) {
  // Unique gradient ids, so several marks can share a page.
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const iri = `pulse-iri-${id}`;
  const glass = `pulse-glass-${id}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="216 216 592 592"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <linearGradient id={iri} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#19B5C8" />
          <stop offset=".28" stopColor="#5B7CFF" />
          <stop offset=".5" stopColor="#9B5CFF" />
          <stop offset=".72" stopColor="#E86BB8" />
          <stop offset="1" stopColor="#FFB547" />
        </linearGradient>
        <radialGradient id={glass} cx=".38" cy=".3" r=".9">
          <stop offset="0" stopColor="#4A5568" />
          <stop offset=".45" stopColor="#16202E" />
          <stop offset="1" stopColor="#2E2A6B" />
        </radialGradient>
      </defs>
      <circle cx="512" cy="512" r="296" fill={`url(#${iri})`} />
      <circle cx="512" cy="512" r="262" fill={`url(#${glass})`} />
      <path
        d="M290 520 H420 L462 430 L522 620 L566 490 L598 520 H734"
        fill="none"
        stroke="#7EE0C3"
        strokeWidth="34"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
