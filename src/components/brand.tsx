export function PingSyncMark({ size = 22 }: { size?: number }) {
  return <svg className="pingsync-mark" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M8.4 7.35A6.2 6.2 0 0 1 17.8 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="m16.1 5.9 1.95 3.2-3.62.74" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M15.6 16.65A6.2 6.2 0 0 1 6.2 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="m7.9 18.1-1.95-3.2 3.62-.74" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="12" cy="12" r="2.2" fill="currentColor" />
  </svg>;
}

export function Brand({ compact = false }: { compact?: boolean }) {
  return <span className="brand" aria-label="PingSync"><span className="brand-symbol"><PingSyncMark /></span>{compact ? null : <span>PingSync</span>}</span>;
}
