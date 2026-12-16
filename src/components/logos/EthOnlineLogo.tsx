export function EthOnlineLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 152 248"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path d="M76 0V173L0 127L76 0Z" fill="url(#ethonline-top-left)" />
      <path d="M76 0V173L152 127L76 0Z" fill="url(#ethonline-top-right)" />
      <path d="M76 248V186L0 141L76 248Z" fill="url(#ethonline-bottom-left)" />
      <path
        d="M76 248V186L152 141L76 248Z"
        fill="url(#ethonline-bottom-right)"
      />
      <defs>
        <linearGradient
          id="ethonline-top-left"
          x1="76"
          y1="22"
          x2="18"
          y2="140"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FE9F15" />
          <stop offset="1" stopColor="#F2349A" />
        </linearGradient>
        <linearGradient
          id="ethonline-top-right"
          x1="76"
          y1="22"
          x2="76"
          y2="173"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#124CD7" />
          <stop offset="1" stopColor="#07EAFA" />
        </linearGradient>
        <linearGradient
          id="ethonline-bottom-left"
          x1="0"
          y1="186"
          x2="76"
          y2="186"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#07EAFA" />
          <stop offset="1" stopColor="#124CD7" />
        </linearGradient>
        <linearGradient
          id="ethonline-bottom-right"
          x1="76"
          y1="186"
          x2="152"
          y2="186"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#F2349A" />
          <stop offset="1" stopColor="#FE9F15" />
        </linearGradient>
      </defs>
    </svg>
  );
}
