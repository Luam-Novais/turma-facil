import type { ButtonHTMLAttributes, ReactNode } from 'react';

import { Loader2 } from 'lucide-react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';

type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children: ReactNode;
}

const variants: Record<ButtonVariant, string> = {
  primary: `
    bg-primary text-primary-foreground
    hover:bg-primary-hover
  `,
  secondary: `
    bg-surface-secondary text-foreground
    hover:bg-surface-hover
  `,
  outline: `
    border border-border bg-transparent
    text-foreground hover:bg-surface-hover
  `,
  ghost: `
    bg-transparent text-foreground-secondary
    hover:bg-surface-hover hover:text-foreground
  `,
  danger: `
    bg-danger text-white
    hover:opacity-90
  `,
};

const sizes: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-12 px-5 text-sm gap-2',
};

export function Button({ children, variant = 'primary', size = 'md', isLoading = false, disabled = false, leftIcon, rightIcon, className = '', type = 'button', ...props }: ButtonProps) {
  const isDisabled = disabled || isLoading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading}
      className={`
        inline-flex items-center justify-center
        rounded-xl font-semibold
        whitespace-nowrap
        transition-colors duration-200
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-primary
        focus-visible:ring-offset-2
        focus-visible:ring-offset-background
        disabled:pointer-events-none
        disabled:opacity-50
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {isLoading ? <Loader2 size={16} className="animate-spin" /> : leftIcon}

      {children}

      {!isLoading && rightIcon}
    </button>
  );
}
