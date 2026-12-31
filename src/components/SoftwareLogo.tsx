export function SoftwareLogo({
  code,
  className = "w-6 h-6",
}: {
  code: string;
  className?: string;
}) {
  switch (code) {
    case "Cv":
      // Canva emblem: circular ring + bold stylized "C"
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.9" />
          <path
            d="M15.4 9.2c-.55-1-1.6-1.55-2.85-1.55-2.3 0-4.1 1.95-4.1 4.45 0 2.3 1.55 3.9 3.65 3.9 1.45 0 2.6-.75 3.35-1.9"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );

    case "Cd":
      // CorelDRAW emblem: iconic hot-air balloon silhouette
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2.5C7.6 2.5 4.8 5.4 4.8 9.2c0 3.7 3.1 6.7 5.2 9.1h4c2.1-2.4 5.2-5.4 5.2-9.1 0-3.8-2.8-6.7-7.2-6.7Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M12 2.5c-1.8 2.4-2.5 4.8-2.5 7 0 3.3 1.3 6.2 2.5 8.8 1.2-2.6 2.5-5.5 2.5-8.8 0-2.2-.7-4.6-2.5-7Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect x="9.7" y="19.5" width="4.6" height="2.4" rx="0.6" fill="currentColor" />
        </svg>
      );

    case "Ps":
      // Adobe Photoshop emblem: rounded square frame + "Ps"
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect
            x="2.2"
            y="2.2"
            width="19.6"
            height="19.6"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.9"
          />
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fill="currentColor"
            fontSize="10.8"
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
            letterSpacing="-0.4"
          >
            Ps
          </text>
        </svg>
      );

    case "Cc":
      // CapCut emblem: iconic intersecting scissor-frame ribbons
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M3.5 7.5 19.5 16.5M3.5 16.5 19.5 7.5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M5 5.2h10.5c1.1 0 2 .9 2 2v.4M5 18.8h10.5c1.1 0 2-.9 2-2v-.4"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );

    case "Gd":
      // Google Docs / Sheet emblem: folded document with text/grid lines
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M6.5 2.8h7.4L18.5 7.4v12.2a1.6 1.6 0 0 1-1.6 1.6H6.5a1.6 1.6 0 0 1-1.6-1.6V4.4a1.6 1.6 0 0 1 1.6-1.6Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M13.5 2.8v4.8h4.9"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 11.5h7M8.5 14.6h7M8.5 17.7h4.2"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case "Ms":
      // Microsoft Office emblem: clean 4-tile grid / Office mark
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <rect x="3" y="3" width="8.2" height="8.2" rx="1.2" />
          <rect x="12.8" y="3" width="8.2" height="8.2" rx="1.2" />
          <rect x="3" y="12.8" width="8.2" height="8.2" rx="1.2" />
          <rect x="12.8" y="12.8" width="8.2" height="8.2" rx="1.2" />
        </svg>
      );

    default:
      return (
        <span className="text-sm font-black tracking-tight">{code}</span>
      );
  }
}
