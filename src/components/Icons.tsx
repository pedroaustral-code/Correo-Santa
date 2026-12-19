interface IconProps {
  className?: string;
}

/** ❄ Copo de nieve */
export function SnowflakeIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <line x1="12" y1="2" x2="12" y2="22" />
      <line x1="3.34" y1="7" x2="20.66" y2="17" />
      <line x1="20.66" y1="7" x2="3.34" y2="17" />
      <path d="M9.5 4.5 12 7l2.5-2.5" />
      <path d="M9.5 19.5 12 17l2.5 2.5" />
      <path d="M4.2 10.6 7.4 9.3 6.2 6.1" />
      <path d="M19.8 13.4 16.6 14.7l1.2 3.2" />
      <path d="M6.2 17.9 7.4 14.7l-3.2-1.3" />
      <path d="M17.8 6.1 16.6 9.3l3.2 1.3" />
    </svg>
  );
}

/** ✉ Sobre postal */
export function EnvelopeIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="m3 7 9 6.2L21 7" />
    </svg>
  );
}

/** 🛷 Trineo */
export function SleighIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d="M3 10.5c1.5 0 2.5 1.2 2.5 2.7V15h10.8a3.2 3.2 0 0 0 3.2-3.2V9.5c-2.2 0-3.2 1.8-5 1.8H8.8c-1.8 0-2.6-2.8-5.8-2.8" />
      <path d="M3.5 19h15.2a3.3 3.3 0 0 0 2.8-1.6" />
      <path d="M7.5 15v4" />
      <path d="M15.5 15v4" />
    </svg>
  );
}

/** 🎄 Árbol de Navidad */
export function ChristmasTreeIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d="M12 3.5 8 9h2.2L6.5 14h2.5L5.5 18.5h13L15 14h2.5L13.8 9H16l-4-5.5Z" />
      <path d="M10.5 18.5V21h3v-2.5" />
    </svg>
  );
}

/** 🧝 Elfo postal */
export function ElfIcon({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#1e1611"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Orejas puntiagudas */}
      <path d="M6.3 13.5 3.6 12l2.1 3.6" fill="#f2cbb0" />
      <path d="M17.7 13.5 20.4 12l-2.1 3.6" fill="#f2cbb0" />
      {/* Rostro */}
      <circle cx="12" cy="14.5" r="5.3" fill="#f7d7bf" />
      {/* Gorro verde de elfo */}
      <path d="M6.2 10.6 12 3.2l5.8 7.4Z" fill="#13382c" />
      {/* Pompón dorado */}
      <circle cx="12" cy="2.9" r="1.4" fill="#d4a238" stroke="#6e1118" strokeWidth="1" />
      {/* Borde rojo del gorro */}
      <rect x="5.4" y="9.8" width="13.2" height="2.6" rx="1.3" fill="#6e1118" />
      {/* Ojos y sonrisa */}
      <circle cx="10" cy="14.5" r="0.8" fill="#1e1611" stroke="none" />
      <circle cx="14" cy="14.5" r="0.8" fill="#1e1611" stroke="none" />
      <path d="M10.2 16.9a2.5 2.5 0 0 0 3.6 0" />
    </svg>
  );
}

/** 🎅 Santa Claus */
export function SantaIcon({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#1e1611"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Gorro rojo */}
      <path d="M6.2 10.4C6.5 6 9.5 3.6 14 3.8c2.2.1 3.9 1.6 4.7 3.8l-1.5 2.8Z" fill="#8f1822" />
      {/* Pompón blanco */}
      <circle cx="19" cy="7.9" r="1.6" fill="#fcf7eb" />
      {/* Borde blanco del gorro */}
      <rect x="5.5" y="9.2" width="13" height="2.6" rx="1.3" fill="#fcf7eb" />
      {/* Rostro */}
      <circle cx="12" cy="14.2" r="5" fill="#f7d7bf" />
      {/* Barba blanca */}
      <path d="M6.6 14.4c0 4 2.5 6.8 5.4 6.8s5.4-2.8 5.4-6.8c-1.2 1.2-2.8 1.7-5.4 1.7s-4.2-.5-5.4-1.7Z" fill="#fcf7eb" />
      {/* Bigote */}
      <path d="M12 15.6c-1 .9-2.2 1-3 .3.6-.9 1.7-1.1 3-.3Zm0 0c1 .9 2.2 1 3 .3-.6-.9-1.7-1.1-3-.3Z" fill="#fcf7eb" strokeWidth="1.2" />
      {/* Ojos y nariz */}
      <circle cx="10.1" cy="13.4" r="0.75" fill="#1e1611" stroke="none" />
      <circle cx="13.9" cy="13.4" r="0.75" fill="#1e1611" stroke="none" />
      <circle cx="12" cy="14.7" r="0.9" fill="#c95a50" stroke="none" />
    </svg>
  );
}

/** ✓ Marca de verificación */
export function CheckIcon({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

/** 📮 Buzón postal */
export function MailboxIcon({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#1e1611"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Poste */}
      <path d="M10.5 16.5V21h3v-4.5" fill="#3b2e23" />
      {/* Cuerpo del buzón rojo */}
      <path d="M5.5 16.5v-6a6.5 6.5 0 0 1 13 0v6Z" fill="#8f1822" />
      {/* Ranura para cartas */}
      <rect x="8.5" y="9.8" width="7" height="2" rx="1" fill="#fcf7eb" strokeWidth="1.2" />
      {/* Detalle dorado */}
      <line x1="8" y1="13.8" x2="16" y2="13.8" stroke="#d4a238" strokeWidth="1.4" />
      {/* Base */}
      <line x1="4.5" y1="16.5" x2="19.5" y2="16.5" />
    </svg>
  );
}

/** Descargar imagen */
export function DownloadIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d="M12 3v12" />
      <path d="m7.5 10.5 4.5 4.5 4.5-4.5" />
      <path d="M4 17.5v1.5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-1.5" />
    </svg>
  );
}

/** Imprimir postal */
export function PrinterIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d="M6.5 9V4h11v5" />
      <rect x="3.5" y="9" width="17" height="8" rx="2" />
      <rect x="6.5" y="14" width="11" height="6" rx="1" fill="none" />
      <circle cx="17" cy="12" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Copiar texto */
export function CopyIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5.5 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v.5" />
    </svg>
  );
}

/** Escribir otra carta / limpiar formulario */
export function WriteNewIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d="M12 20h8.5" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}
