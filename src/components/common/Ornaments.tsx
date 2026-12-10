/** Decorative shapes inspired by the reference: organic blobs, dash marks and outlined pills. */
export function Blob({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 600" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      <path d="M421 64c74 40 132 124 118 206-13 82-98 162-182 208-84 47-166 61-226 24S30 360 41 270 112 95 196 56s151-32 225 8z" fill="currentColor" />
    </svg>
  );
}

export function Dashes({ className = "" }: { className?: string }) {
  return (
    <span className={`pointer-events-none inline-flex items-center gap-1.5 ${className}`} aria-hidden="true">
      <span className="h-0.5 w-3 rounded-full bg-current" />
      <span className="h-0.5 w-7 rounded-full bg-current" />
    </span>
  );
}

export function Pills({ className = "" }: { className?: string }) {
  return (
    <span className={`pointer-events-none flex flex-col items-end gap-2 ${className}`} aria-hidden="true">
      <span className="h-3.5 w-24 rounded-full border-2 border-current" />
      <span className="h-3.5 w-16 rounded-full border-2 border-current" />
    </span>
  );
}
