export function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg
      width="14"
      height="16"
      viewBox="1.5 0 21 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <ellipse cx="12" cy="12" rx="4" ry="9.5" />
      <path d="M2.5 12h19" />
    </svg>
  );
}
