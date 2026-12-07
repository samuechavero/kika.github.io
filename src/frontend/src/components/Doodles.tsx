import type { SVGProps } from "react";

type DoodleProps = SVGProps<SVGSVGElement>;

export function PawDoodle(props: DoodleProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <ellipse cx="7" cy="7.5" rx="2.1" ry="2.7" />
      <ellipse cx="12" cy="5.6" rx="2.1" ry="2.9" />
      <ellipse cx="17" cy="7.5" rx="2.1" ry="2.7" />
      <ellipse cx="20" cy="12.4" rx="1.9" ry="2.3" />
      <path d="M12 10.2c3.1 0 5.6 2.4 5.6 5.1 0 2.3-1.9 3.6-3.7 3.6-1 0-1.4-.4-1.9-.4s-.9.4-1.9.4c-1.8 0-3.7-1.3-3.7-3.6 0-2.7 2.5-5.1 5.6-5.1Z" />
    </svg>
  );
}

export function HeartDoodle(props: DoodleProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 21s-7.5-4.6-9.4-9.2C1.2 8.2 3.1 4.8 6.5 4.8c2 0 3.4 1.1 4.2 2.3.4.6.9.6 1.3 0 .8-1.2 2.2-2.3 4.2-2.3 3.4 0 5.3 3.4 3.9 7C19.5 16.4 12 21 12 21Z" />
    </svg>
  );
}

export function StarDoodle(props: DoodleProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 3.5c.6 3.4 1.6 4.4 5 5-3.4.6-4.4 1.6-5 5-.6-3.4-1.6-4.4-5-5 3.4-.6 4.4-1.6 5-5Z"
        fill="currentColor"
      />
      <path
        d="M18.5 14c.3 1.7.8 2.2 2.5 2.5-1.7.3-2.2.8-2.5 2.5-.3-1.7-.8-2.2-2.5-2.5 1.7-.3 2.2-.8 2.5-2.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SquiggleDoodle(props: DoodleProps) {
  return (
    <svg viewBox="0 0 60 12" fill="none" aria-hidden="true" {...props}>
      <path
        d="M2 8c5-6 9-6 14 0s9 6 14 0 9-6 14 0 9 6 14 0"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
