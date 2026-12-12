// Interface icons: one 24px grid, 2px round stroke, drawn for Chore Champs.
const PATHS = {
  home: <path d="M4 11.5 12 5l8 6.5M6.5 10v9h11v-9M10 19v-5h4v5" />,
  key: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="m11 12 8-8M16 7l2.5 2.5M14 9l2 2" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5M12 14.5v2.5" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  checkCircle: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m8.2 12.3 2.6 2.6 5-5.3" />
    </>
  ),
  tap: <path d="M10 13V5.5a1.75 1.75 0 0 1 3.5 0V11l3.6.7a2.4 2.4 0 0 1 1.9 2.7l-.6 4.1A3 3 0 0 1 15.4 21h-3.1a3 3 0 0 1-2.5-1.3L6.5 15a1.6 1.6 0 0 1 2.4-2.1z" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  redo: <path d="M19 8v4.5h-4.5M18.6 12.4A7 7 0 1 1 17 7.4" />,
  star: <path d="m12 3.8 2.5 5.2 5.6.8-4 3.9 1 5.6-5.1-2.7-5.1 2.7 1-5.6-4-3.9 5.6-.8z" />,
  flame: <path d="M12 21c-3.6 0-6-2.4-6-5.6 0-3.4 2.6-5 3.4-8.4 2 1.1 2.6 3 2.6 4.6 1-.9 1.6-2.3 1.5-3.9 2.7 1.8 4.5 4.6 4.5 7.7 0 3.2-2.4 5.6-6 5.6zM12 21c-1.5 0-2.6-1-2.6-2.5 0-1.8 1.6-2.4 2.6-4.1 1 1.7 2.6 2.3 2.6 4.1 0 1.5-1.1 2.5-2.6 2.5z" />,
  coin: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M14.6 9.2c-.5-.8-1.4-1.2-2.6-1.2-1.6 0-2.6.8-2.6 1.9 0 2.6 5.4 1.4 5.4 4.2 0 1.1-1.1 1.9-2.8 1.9-1.3 0-2.3-.5-2.8-1.3M12 6.5V8m0 8v1.5" />
    </>
  ),
  gift: (
    <>
      <rect x="4" y="9" width="16" height="4" rx="1" />
      <path d="M5.5 13v7h13v-7M12 9v11M12 9c-1.4-3-5-3.6-5.2-1.6C6.6 9 10 9 12 9zm0 0c1.4-3 5-3.6 5.2-1.6.2 1.6-3.2 1.6-5.2 1.6z" />
    </>
  ),
  chart: <path d="M4.5 19.5h15M7 19.5V13M12 19.5V6.5M17 19.5v-9" />,
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5v2.2M12 18.3v2.2M20.5 12h-2.2M5.7 12H3.5M18 6l-1.6 1.6M7.6 16.4 6 18M18 18l-1.6-1.6M7.6 7.6 6 6" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 19c.4-3.2 2.6-5 5.5-5s5.1 1.8 5.5 5M15.5 5.8a3 3 0 0 1 0 5.4M17.5 14.4c1.7.6 2.8 2.2 3 4.6" />
    </>
  ),
  badge: (
    <>
      <circle cx="12" cy="10" r="6.5" />
      <path d="m8.5 15.5-1.5 5 5-2 5 2-1.5-5M12 7.2l.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  back: <path d="M10 6.5 4.5 12l5.5 5.5M5 12h14.5" />,
  chevronLeft: <path d="m14.5 6-6 6 6 6" />,
  chevronRight: <path d="m9.5 6 6 6-6 6" />,
  edit: <path d="M5 19l.8-3.8L15.6 5.4a1.9 1.9 0 0 1 2.7 0l.3.3a1.9 1.9 0 0 1 0 2.7L8.8 18.2zM13.8 7.2l3 3" />,
  trash: <path d="M5 7h14M10 7V5h4v2M7 7l.9 12.5h8.2L17 7M10.5 10.5v6M13.5 10.5v6" />,
  download: <path d="M12 4.5v10M7.5 10.5 12 15l4.5-4.5M5 19.5h14" />,
  upload: <path d="M12 15V5M7.5 9.5 12 5l4.5 4.5M5 19.5h14" />,
  bug: (
    <>
      <rect x="8" y="8" width="8" height="11" rx="4" />
      <path d="M9.5 8a2.5 2.5 0 0 1 5 0M12 11v8M8 12H4.5M19.5 12H16M8 16.5l-3 1.5M16 16.5l3 1.5M8.5 9.5 6 7.5M15.5 9.5 18 7.5" />
    </>
  ),
  bulb: <path d="M9.5 17.5h5M10 20.5h4M12 3.5a5.5 5.5 0 0 0-3.3 9.9c.6.5.8 1.1.8 1.8v.3h5v-.3c0-.7.2-1.3.8-1.8A5.5 5.5 0 0 0 12 3.5z" />,
  info: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5.5M12 7.8v.2" />
    </>
  ),
  sparkle: <path d="M12 4v4M12 16v4M4 12h4M16 12h4M7 7l1.8 1.8M15.2 15.2 17 17M17 7l-1.8 1.8M8.8 15.2 7 17" />,
  hourglass: <path d="M7 4h10M7 20h10M8 4c0 4.5 4 5.5 4 8s-4 3.5-4 8M16 4c0 4.5-4 5.5-4 8s4 3.5 4 8" />,
  pause: <path d="M9 6v12M15 6v12" />,
};

/** Inline SVG icon. Decorative by default; pass `label` to expose it to screen readers. */
export default function Icon({ name, size = 24, label, className = '' }) {
  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={label ? undefined : 'true'}
      role={label ? 'img' : undefined}
      aria-label={label}
      focusable="false"
    >
      {PATHS[name] || PATHS.star}
    </svg>
  );
}
