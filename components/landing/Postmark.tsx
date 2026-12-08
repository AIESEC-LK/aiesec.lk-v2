/** Circular postmark reading "Sincerely Sri Lankan", used as the iCX brand mark. */
export function Postmark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label="Sincerely Sri Lankan postmark" className={className}>
      <defs>
        <path id="postmark-ring" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
      </defs>
      <circle cx="100" cy="100" r="94" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="100" cy="100" r="52" fill="none" stroke="currentColor" strokeWidth="2" />
      <text fill="currentColor" fontSize="17" fontWeight="800" letterSpacing="5" style={{ fontFamily: "var(--font-archivo)" }}>
        <textPath href="#postmark-ring">SINCERELY · SRI LANKAN · SINCE 1995 ·</textPath>
      </text>
      <text x="100" y="94" textAnchor="middle" fill="currentColor" fontSize="15" fontWeight="800" style={{ fontFamily: "var(--font-archivo)" }}>
        AIESEC
      </text>
      <text x="100" y="116" textAnchor="middle" fill="currentColor" fontSize="13" fontStyle="italic" style={{ fontFamily: "var(--font-fraunces)" }}>
        with love
      </text>
    </svg>
  );
}
