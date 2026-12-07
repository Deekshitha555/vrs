export function LampEffect({ children, className = "" }) {
  return (
    <div className={`lamp-effect ${className}`.trim()}>
      <div className="lamp-effect-glow" aria-hidden="true" />
      <div className="lamp-effect-beam" aria-hidden="true" />
      <div className="lamp-effect-content">{children}</div>
    </div>
  );
}
