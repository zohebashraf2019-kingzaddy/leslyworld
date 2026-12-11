/**
 * Lesley's signature logo: "Lesley" in script with IZQUIERDO in spaced capitals.
 * Sizes are driven by the `size` (rem) of the script line.
 */
export function Logo({ size = 2, surname = true, className = "" }: { size?: number; surname?: boolean; className?: string }) {
  return (
    <span className={`inline-flex flex-col items-center leading-none ${className}`} aria-label="Lesley Izquierdo">
      <span aria-hidden className="script" style={{ fontSize: `${size}rem`, lineHeight: 1.05, paddingInline: "0.12em" }}>
        Lesley
      </span>
      {surname && (
        <span
          aria-hidden
          className="font-semibold uppercase"
          style={{ fontSize: `${Math.max(0.56, size * 0.105)}rem`, letterSpacing: "0.5em", paddingLeft: "0.5em", marginTop: `${size * 0.24}rem` }}
        >
          Izquierdo
        </span>
      )}
    </span>
  );
}
