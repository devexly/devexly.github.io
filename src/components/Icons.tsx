import { SVGProps } from 'react';

const iconProps = (props: SVGProps<SVGSVGElement>) => ({
  xmlns: 'http://www.w3.org/2000/svg',
  fill: 'none',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  ...props,
});

export const IconGithub = (props: SVGProps<SVGSVGElement>) => (
  <svg {...iconProps({ viewBox: '0 0 24 24', strokeWidth: 1.5, ...props })}>
    <path
      stroke="currentColor"
      d="M9 19c-4 1.5-4-2-6-2m12 4v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 18 4.77 5.07 5.07 0 0 0 17.91 1S16.73.65 14 2.48a13.38 13.38 0 0 0-5 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77 5.44 5.44 0 0 0 3.5 9.5c0 5.42 3.3 6.61 6.44 7a3.37 3.37 0 0 0-.94 2.61V21"
    />
  </svg>
);

export const IconArrowNarrowRight = (props: SVGProps<SVGSVGElement>) => (
  <svg {...iconProps({ viewBox: '0 0 20 20', strokeWidth: 1.5, ...props })}>
    <path stroke="currentColor" d="M4.167 10h11.666" />
    <path stroke="currentColor" d="m10.833 5 5 5-5 5" />
  </svg>
);

export const IconQuotes = (props: SVGProps<SVGSVGElement>) => (
  <svg {...iconProps({ viewBox: '0 0 24 24', strokeWidth: 1.4, ...props })}>
    <path
      stroke="currentColor"
      d="M7 13h3l-1 4H6a4 4 0 0 1 0-8 4 4 0 0 1 0-2m10 6h3l-1 4h-3a4 4 0 0 1 0-8 4 4 0 0 1 0-2"
    />
  </svg>
);

export const IconCaretDown = (props: SVGProps<SVGSVGElement>) => (
  <svg {...iconProps({ viewBox: '0 0 20 20', strokeWidth: 1.5, ...props })}>
    <path stroke="currentColor" d="m5 8 5 5 5-5" />
  </svg>
);

export const IconList = (props: SVGProps<SVGSVGElement>) => (
  <svg {...iconProps({ viewBox: '0 0 24 24', strokeWidth: 1.5, ...props })}>
    <path stroke="currentColor" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

export const IconX = (props: SVGProps<SVGSVGElement>) => (
  <svg {...iconProps({ viewBox: '0 0 24 24', strokeWidth: 1.5, ...props })}>
    <path stroke="currentColor" d="m6 6 12 12M6 18 18 6" />
  </svg>
);

export const IconArrowBend = (props: SVGProps<SVGSVGElement>) => (
  <svg {...iconProps({ viewBox: '0 0 24 24', strokeWidth: 1.4, ...props })}>
    <path stroke="currentColor" d="M5 5h9a5 5 0 0 1 5 5v9" />
    <path stroke="currentColor" d="m10 14 9 5-5 1" />
  </svg>
);

export const IconPaperPlane = (props: SVGProps<SVGSVGElement>) => (
  <svg {...iconProps({ viewBox: '0 0 24 24', strokeWidth: 1.4, ...props })}>
    <path stroke="currentColor" d="m4 4 16 8-16 8 3-8 13-1-13-1-3-6z" />
  </svg>
);

export const IconTelegram = (props: SVGProps<SVGSVGElement>) => (
  <svg {...iconProps({ viewBox: '0 0 24 24', strokeWidth: 1.4, ...props })}>
    <path
      stroke="currentColor"
      d="M20.5 3.5 3.5 10.5l5.3 1.8 1.7 5.7 3.1-4.1 4.3 3.2 2.6-13.6Z"
    />
    <path stroke="currentColor" d="m9 12.3 8.4-6.2" />
  </svg>
);
