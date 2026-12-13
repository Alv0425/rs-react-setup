import type { SVGProps } from 'react';

interface SvgIconProps extends SVGProps<SVGSVGElement> {
  url: string;
}

export function SvgIcon({ url, className, ...props }: SvgIconProps) {
  return (
    <svg className={className} {...props}>
      <use href={url} />
    </svg>
  );
}
