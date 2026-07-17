import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { brand } from '../data/site';

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  showIcon?: boolean;
};

const base =
  'group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold';

const variants = {
  primary:
    'bg-gold text-navy-950 shadow-[0_14px_34px_rgba(212,175,55,0.24)] hover:-translate-y-0.5 hover:bg-[#e1bf52]',
  secondary:
    'border border-white/20 bg-white/10 text-white backdrop-blur hover:-translate-y-0.5 hover:border-gold/60 hover:bg-white/15',
  ghost:
    'border border-navy-950/10 bg-white text-navy-950 shadow-card hover:-translate-y-0.5 hover:border-gold/60',
};

export function whatsappUrl() {
  return `https://wa.me/${brand.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
    brand.whatsappMessage,
  )}`;
}

export function Button({
  children,
  variant = 'primary',
  showIcon = true,
  className = '',
  ...props
}: ButtonProps) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...props}>
      <span>{children}</span>
      {showIcon ? (
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      ) : null}
    </a>
  );
}
