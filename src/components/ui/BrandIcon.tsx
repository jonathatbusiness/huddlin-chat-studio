import type { SVGProps } from 'react';

export function BrandIcon({ onDark = false, ...props }: SVGProps<SVGSVGElement> & { onDark?: boolean }) {
  return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 88" aria-hidden="true" {...props}>
    <rect width="88" height="88" rx="23" fill={onDark ? "#6258a5" : "#48427f"} />
    <path d="M16 22Q16 18 22 18H53Q59 18 59 24V40Q59 46 53 46H34L23 55V46H22Q16 46 16 40Z" fill="#c5bff6" />
    <path d="M37 42Q37 36 43 36H66Q72 36 72 42V59Q72 65 66 65H64V75L51 65H43Q37 65 37 59Z" fill="#fff" />
  </svg>;
}
