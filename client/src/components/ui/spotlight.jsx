import { useId } from "react";

export function Spotlight({ className = "", fill = "#e97124" }) {
  const gradientId = `spotlight-${useId().replace(/:/g, "")}`;

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      focusable="false"
      preserveAspectRatio="none"
      viewBox="0 0 1200 700"
    >
      <defs>
        <radialGradient id={gradientId} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse">
          <stop stopColor={fill} stopOpacity=".4" />
          <stop offset=".38" stopColor={fill} stopOpacity=".17" />
          <stop offset="1" stopColor={fill} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="400" cy="280" rx="570" ry="480" fill={`url(#${gradientId})`} />
    </svg>
  );
}
