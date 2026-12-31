import * as React from "react";

interface KSWordmarkProps extends React.SVGProps<SVGSVGElement> {
  title?: string;
}

export function KSWordmark({
  title = "K.S.",
  className,
  ...props
}: KSWordmarkProps) {
  return (
    <svg
      viewBox="0 0 342 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      className={className}
      {...props}
    >
      <title>{title}</title>

      {/* K — stem + upper arm + lower leg */}
      <rect x="8" y="10" width="26" height="120" fill="currentColor" />
      <path d="M84 10H120L52 74H34V56L84 10Z" fill="currentColor" />
      <path d="M64 58L124 130H88L44 74L64 58Z" fill="currentColor" />

      {/* First geometric square period */}
      <rect x="138" y="104" width="26" height="26" fill="currentColor" />

      {/* S — uniform 26px geometric stroke */}
      <path
        d="M284 23H218A23.5 23.5 0 0 0 218 70H256A23.5 23.5 0 0 1 256 117H186"
        stroke="currentColor"
        strokeWidth="26"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />

      {/* Second geometric square period */}
      <rect x="308" y="104" width="26" height="26" fill="currentColor" />
    </svg>
  );
}
