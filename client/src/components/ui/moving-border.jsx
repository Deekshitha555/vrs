export function MovingBorder({
  as: Element = "a",
  children,
  className = "",
  duration = 2800,
  ...props
}) {
  return (
    <Element
      className={`moving-border ${className}`.trim()}
      style={{ "--border-duration": `${duration}ms` }}
      {...props}
    >
      <span className="moving-border-content">{children}</span>
    </Element>
  );
}
