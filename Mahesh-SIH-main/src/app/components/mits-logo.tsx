import * as React from "react";

export function MITSLogo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      aria-label="MITS Connect Logo"
      {...props}
    >
      <g>
        <path fill="hsl(var(--primary))" d="M10,10 h80 v80 h-80z" />
        <path fill="hsl(var(--primary-foreground))" d="M20,70 l30,-40 l30,40 h-20 v-20 h-20 v20z" />
      </g>
    </svg>
  );
}
