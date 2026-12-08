import type { ServiceKey } from "@/content/site";

type P = { className?: string };
const base = { viewBox: "0 0 24 24", "aria-hidden": true as const, focusable: false as const };

export const PlaneIcon = ({ className }: P) => (
  <svg {...base} className={className} fill="currentColor">
    <path d="M21.6 2.4 2.7 9.6c-.8.3-.8 1.4 0 1.7l4.6 1.8 1.8 5.6c.2.7 1.1.9 1.6.4l2.5-2.6 4.4 3.3c.6.4 1.4.1 1.6-.6L22.9 3.6c.2-.9-.5-1.5-1.3-1.2ZM9.6 12.7l8.5-5.6-6.7 7-.3 3.2-1.5-4.6Z" />
  </svg>
);

export const BriefcaseIcon = ({ className }: P) => (
  <svg {...base} className={className} fill="currentColor">
    <path d="M9 3a2 2 0 0 0-2 2v1H5a3 3 0 0 0-3 3v2h20V9a3 3 0 0 0-3-3h-2V5a2 2 0 0 0-2-2H9Zm0 2h6v1H9V5ZM2 13v5a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-5h-8v1.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V13H2Z" />
  </svg>
);

export const ArrowIcon = ({ className }: P) => (
  <svg {...base} className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 12h16M13 5l7 7-7 7" />
  </svg>
);

export const InstagramIcon = ({ className }: P) => (
  <svg {...base} className={className} fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const TikTokIcon = ({ className }: P) => (
  <svg {...base} className={className} fill="currentColor">
    <path d="M16.6 2h-3.2v13.3a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.2a6.1 6.1 0 1 0 5.2 6V8.6a7.4 7.4 0 0 0 4.3 1.4V6.8a4.3 4.3 0 0 1-4.3-4.8Z" />
  </svg>
);

export const WhatsAppIcon = ({ className }: P) => (
  <svg {...base} className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3.5 20.5 5 16A8.5 8.5 0 1 1 8 19l-4.5 1.5Z" />
    <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2L9 8.5Z" fill="currentColor" stroke="none" />
  </svg>
);

export const MailIcon = ({ className }: P) => (
  <svg {...base} className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="m4 8 8 6 8-6" />
  </svg>
);

/** Íconos de servicio (trazo violeta redondeado, estilo cartoon). */
export function ServiceIcon({ name, className }: { name: ServiceKey } & P) {
  const s = { ...base, className, fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (name) {
    case "ux":
      return (
        <svg {...s}>
          <path d="M6.5 3c1.7 0 2.5 1.3 2 3L7 12c-.5 1.6-1.3 4-1 6 .2 1.6 1.9 1.6 2.2 0 .4-2.3-.1-4.8-.6-6.6" />
          <rect x="11" y="9" width="9" height="9" rx="2.5" />
          <circle cx="12" cy="9" r="4.5" />
        </svg>
      );
    case "dev":
      return (
        <svg {...s}>
          <rect x="2.5" y="4" width="19" height="14" rx="3" />
          <path d="m9.5 9-3 3 3 3M14.5 9l3 3-3 3M8 21h8" />
        </svg>
      );
    case "motion":
      return (
        <svg {...s}>
          <circle cx="12" cy="12" r="9" />
          <path d="m10 8.5 5.5 3.5-5.5 3.5v-7Z" />
        </svg>
      );
    case "3d":
      return (
        <svg {...s}>
          <path d="m12 2.5 8.5 4.8v9.4L12 21.5l-8.5-4.8V7.3L12 2.5Z" />
          <path d="m3.5 7.3 8.5 4.9 8.5-4.9M12 12.2v9.3" />
        </svg>
      );
    case "seo":
      return (
        <svg {...s}>
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m15.5 15.5 5 5M8 12.5l2-2 1.5 1.5L14 9" />
        </svg>
      );
  }
}
