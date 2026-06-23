import type { SVGProps } from 'react'

/* Ícones inline (stroke), estilo Lucide. Sem dependências externas. */

type P = SVGProps<SVGSVGElement>
const S = ({ children, ...p }: P & { children: React.ReactNode }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...p}
  >
    {children}
  </svg>
)

export const IconMenu = (p: P) => (
  <S {...p}>
    <line x1="4" y1="6" x2="20" y2="6" />
    <line x1="4" y1="12" x2="20" y2="12" />
    <line x1="4" y1="18" x2="20" y2="18" />
  </S>
)
export const IconClose = (p: P) => (
  <S {...p}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </S>
)
export const IconArrowRight = (p: P) => (
  <S {...p}>
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </S>
)
export const IconCheck = (p: P) => (
  <S {...p}>
    <polyline points="20 6 9 17 4 12" />
  </S>
)
export const IconSparkles = (p: P) => (
  <S {...p}>
    <path d="M12 3l1.9 4.6L18.5 9l-4.6 1.4L12 15l-1.9-4.6L5.5 9l4.6-1.4L12 3z" />
    <path d="M19 14l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z" />
  </S>
)
export const IconChart = (p: P) => (
  <S {...p}>
    <line x1="3" y1="3" x2="3" y2="21" />
    <line x1="3" y1="21" x2="21" y2="21" />
    <rect x="7" y="12" width="3" height="6" />
    <rect x="13" y="8" width="3" height="10" />
    <rect x="18" y="5" width="2" height="13" />
  </S>
)
export const IconGraduation = (p: P) => (
  <S {...p}>
    <path d="M22 10L12 5 2 10l10 5 10-5z" />
    <path d="M6 12v5c0 1 3 3 6 3s6-2 6-3v-5" />
  </S>
)
export const IconBuilding = (p: P) => (
  <S {...p}>
    <rect x="4" y="3" width="16" height="18" rx="1" />
    <line x1="9" y1="7" x2="9" y2="7" />
    <line x1="15" y1="7" x2="15" y2="7" />
    <line x1="9" y1="11" x2="9" y2="11" />
    <line x1="15" y1="11" x2="15" y2="11" />
    <path d="M10 21v-4h4v4" />
  </S>
)
export const IconBot = (p: P) => (
  <S {...p}>
    <rect x="4" y="8" width="16" height="12" rx="2" />
    <path d="M12 8V4" />
    <circle cx="12" cy="3" r="1" />
    <line x1="9" y1="13" x2="9" y2="14" />
    <line x1="15" y1="13" x2="15" y2="14" />
    <path d="M2 13v3M22 13v3" />
  </S>
)
export const IconCode = (p: P) => (
  <S {...p}>
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </S>
)
export const IconPlug = (p: P) => (
  <S {...p}>
    <path d="M9 2v6M15 2v6" />
    <path d="M7 8h10v4a5 5 0 0 1-10 0V8z" />
    <path d="M12 17v5" />
  </S>
)
export const IconShield = (p: P) => (
  <S {...p}>
    <path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-4z" />
    <polyline points="9 12 11 14 15 10" />
  </S>
)
export const IconRocket = (p: P) => (
  <S {...p}>
    <path d="M5 13c-2 1-3 5-3 5s4-1 5-3" />
    <path d="M12 19l-3-3 7-9a4 4 0 0 1 5-1 4 4 0 0 1-1 5l-9 7z" />
    <circle cx="15" cy="9" r="1" />
  </S>
)
export const IconZap = (p: P) => (
  <S {...p}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </S>
)
export const IconLayers = (p: P) => (
  <S {...p}>
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </S>
)
export const IconGlobe = (p: P) => (
  <S {...p}>
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z" />
  </S>
)
export const IconUsers = (p: P) => (
  <S {...p}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </S>
)
export const IconClock = (p: P) => (
  <S {...p}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </S>
)
export const IconHeadset = (p: P) => (
  <S {...p}>
    <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
    <path d="M4 14a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2z" />
    <path d="M20 14a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2 2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2z" />
    <path d="M18 20a4 4 0 0 1-4 3h-2" />
  </S>
)
export const IconSun = (p: P) => (
  <S {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </S>
)
export const IconMoon = (p: P) => (
  <S {...p}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </S>
)
export const IconMail = (p: P) => (
  <S {...p}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <polyline points="22 6 12 13 2 6" />
  </S>
)
export const IconWhatsapp = (p: P) => (
  <S {...p}>
    <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5z" />
    <path d="M8.5 9c0 4 2.5 6.5 6.5 6.5" />
  </S>
)
export const IconLinkedin = (p: P) => (
  <S {...p}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </S>
)
export const IconGithub = (p: P) => (
  <S {...p}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-1-2.6c3-.3 6.2-1.5 6.2-6.7A5.2 5.2 0 0 0 19.9 5 4.9 4.9 0 0 0 19.8 1.4S18.7 1 16 2.8a13.4 13.4 0 0 0-7 0C6.3 1 5.2 1.4 5.2 1.4A4.9 4.9 0 0 0 5.1 5 5.2 5.2 0 0 0 4 8.3c0 5.2 3.2 6.4 6.2 6.7a3.4 3.4 0 0 0-1 2.6V21" />
  </S>
)
export const IconQuote = (p: P) => (
  <S {...p}>
    <path d="M7 7H4a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h4v3l3-3V8a1 1 0 0 0-1-1H7z" />
    <path d="M19 7h-3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h4v3l-1-3" />
  </S>
)
export const IconPlus = (p: P) => (
  <S {...p}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </S>
)
export const IconPalette = (p: P) => (
  <S {...p}>
    <circle cx="12" cy="12" r="10" />
    <circle cx="8.5" cy="10.5" r="1" />
    <circle cx="12" cy="8" r="1" />
    <circle cx="15.5" cy="10.5" r="1" />
    <path d="M12 22a3 3 0 0 1 0-6 2 2 0 0 0 2-2 2 2 0 0 1 2-2 4 4 0 0 0 0-8" />
  </S>
)
export const IconCompass = (p: P) => (
  <S {...p}>
    <circle cx="12" cy="12" r="10" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
  </S>
)
