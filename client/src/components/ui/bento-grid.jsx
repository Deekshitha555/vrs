export function BentoGrid({ children, className = "" }) {
  return <div className={`bento-grid ${className}`.trim()}>{children}</div>;
}

export function BentoGridItem({
  as: Element = "div",
  children,
  className = "",
  onPointerMove,
  ...props
}) {
  function updateSpotlight(event) {
    if (event.pointerType === "mouse") {
      const bounds = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
      event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
    }

    onPointerMove?.(event);
  }

  return (
    <Element
      className={`bento-grid-item ${className}`.trim()}
      onPointerMove={updateSpotlight}
      {...props}
    >
      {children}
    </Element>
  );
}
