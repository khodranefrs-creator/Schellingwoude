/**
 * Lightweight reveal wrapper. Content is always present in the DOM and becomes
 * visible with a short, staggered fade — no scroll observers, no hidden content
 * for screen readers, search engines or full-page captures.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div className={`reveal ${className}`} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
