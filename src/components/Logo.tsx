type Props = { className?: string; title?: string; animated?: boolean };

/** Geometric "aLi" wordmark. The square dot of the i is the brand node. */
export function LogoMark({ className, title = "aLi", animated = false }: Props) {
  return (
    <svg viewBox="0 4 52 32" className={`${className ?? ""} ${animated ? "logo-anim" : ""}`} role="img" aria-label={title} overflow="visible">
      <title>{title}</title>
      <g fill="currentColor">
        <path d="M12 17.8a8.2 8.2 0 1 0 0 16.4 8.2 8.2 0 0 0 0-16.4Zm0 4.4a3.8 3.8 0 1 1 0 7.6 3.8 3.8 0 0 1 0-7.6Z" />
        <rect x="18" y="18" width="4.4" height="16" rx="0.6" />
        <rect x="27.4" y="6" width="4.4" height="28" rx="0.6" />
        <rect x="27.4" y="29.6" width="12.6" height="4.4" rx="0.6" />
        <rect x="44" y="18" width="4.4" height="16" rx="0.6" />
      </g>
      {/* the dot of the i: the brand's red node */}
      {animated && <rect x="44" y="8.6" width="4.4" height="4.4" rx="0.6" className="logo-ring" />}
      <rect x="44" y="8.6" width="4.4" height="4.4" rx="0.6" className="logo-dot" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className ?? ""}`}>
      <LogoMark className="h-7 w-auto text-text" animated />
      <span className="hidden flex-col leading-none sm:flex">
        <span className="font-display text-[0.8rem] font-semibold tracking-[0.18em] text-text">AHAMMAD ALI</span>
        <span className="mt-1 text-[0.7rem] text-text-3">Independent developer</span>
      </span>
    </span>
  );
}
