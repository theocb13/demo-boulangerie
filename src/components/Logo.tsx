// Logo « tampon » : épi de blé au centre, texte circulaire qui tourne lentement.
export function Wheat({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22V8" />
      <path d="M12 8c0-2.5 1.5-4.5 0-6-1.5 1.5 0 3.5 0 6Z" />
      <path d="M12 12c-2.5 0-4.5-1.5-4.5-4 2.5 0 4.5 1.5 4.5 4Zm0 0c2.5 0 4.5-1.5 4.5-4-2.5 0-4.5 1.5-4.5 4Z" />
      <path d="M12 16.5c-2.5 0-4.5-1.5-4.5-4 2.5 0 4.5 1.5 4.5 4Zm0 0c2.5 0 4.5-1.5 4.5-4-2.5 0-4.5 1.5-4.5 4Z" />
    </svg>
  );
}

export function Stamp({ text, className = "", spin = true }: { text: string; className?: string; spin?: boolean }) {
  const id = `ring-${text.length}`;
  return (
    <span className={`relative inline-flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 100 100" aria-hidden="true" className={`absolute inset-0 h-full w-full ${spin ? "spin-slow" : ""}`}>
        <defs>
          <path id={id} d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
        </defs>
        <text fontSize="10.5" fontWeight="700" letterSpacing="2.2" fill="currentColor" style={{ fontFamily: "var(--font-figtree)" }}>
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <Wheat className="h-[38%] w-[38%]" />
    </span>
  );
}
