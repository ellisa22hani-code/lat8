import Link from 'next/link';
import { forwardRef } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-cream focus-visible:ring-terracotta disabled:opacity-50 disabled:pointer-events-none select-none';

const variants: Record<Variant, string> = {
  primary: 'bg-terracotta text-cream hover:bg-terracotta-600 shadow-sm hover:shadow-md',
  secondary: 'bg-olive text-cream hover:bg-olive-600 shadow-sm hover:shadow-md',
  ghost: 'text-ink hover:bg-olive/10 border border-olive/20 hover:border-olive/40',
  danger:
    'bg-transparent text-terracotta-700 border border-terracotta/30 hover:bg-terracotta/10',
};

const sizes: Record<Size, string> = {
  sm: 'text-sm px-4 py-2',
  md: 'text-sm px-5 py-2.5',
  lg: 'text-base px-7 py-3.5',
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

type AsButton = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
  };

type AsLink = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps | 'href'> & {
    href: string;
  };

type ButtonProps = AsButton | AsLink;

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button(props, ref) {
    const { variant = 'primary', size = 'md', className = '', children } = props;
    const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

    if (props.href !== undefined) {
      const { variant: _v, size: _s, className: _c, children: _ch, href, ...anchorRest } = props;
      void _v; void _s; void _c; void _ch;
      return (
        <Link
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={cls}
          {...anchorRest}
        >
          {children}
        </Link>
      );
    }

    const { variant: _v, size: _s, className: _c, children: _ch, href: _h, ...buttonRest } =
      props as AsButton;
    void _v; void _s; void _c; void _ch; void _h;
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={cls}
        {...buttonRest}
      >
        {children}
      </button>
    );
  },
);
