import { useState } from "react";

export function InfiniteMovingCards({
  children,
  className = "",
  duration = 42,
  direction = "left",
  label = "Moving cards",
}) {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div
      className={`infinite-moving-region ${className}`.trim()}
      style={{
        "--infinite-moving-duration": `${duration}s`,
        "--infinite-moving-direction": direction === "right" ? "reverse" : "normal",
      }}
    >
      <div className="infinite-moving-cards" role="region" aria-label={label} tabIndex={0}>
        <div
          className="infinite-moving-track"
          style={{ animationPlayState: isPaused ? "paused" : undefined }}
        >
          <div className="infinite-moving-group">{children}</div>
          <div className="infinite-moving-group" aria-hidden="true">
            {children}
          </div>
        </div>
      </div>
      <button
        className="infinite-moving-toggle"
        type="button"
        aria-pressed={isPaused}
        onClick={() => setIsPaused((paused) => !paused)}
      >
        {isPaused ? "Resume reviews" : "Pause reviews"}
      </button>
    </div>
  );
}
