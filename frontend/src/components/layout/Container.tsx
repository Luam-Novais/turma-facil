import type { HTMLAttributes } from 'react';

interface PageContainerProps extends HTMLAttributes<HTMLElement> {}

export function PageContainer({ children, className = '', ...props }: PageContainerProps) {
  return (
    <main
      className={`
        mx-auto w-full max-w-7xl
        px-4 py-6
        md:px-8 md:py-8
        ${className}
      `}
      {...props}
    >
      {children}
    </main>
  );
}

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {}

export function Container({ children, className = '', ...props }: ContainerProps) {
  return (
    <div
      className={`
        w-full rounded-xl
        border border-border
        bg-surface p-4
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
}

export function Card({ children, className = '', elevated = false, ...props }: CardProps) {
  return (
    <div
      className={`
        rounded-xl border border-border
        bg-surface p-4
        ${elevated ? 'shadow-sm' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}


interface SectionProps extends HTMLAttributes<HTMLElement> {
  title?: string;
  description?: string;
}

export function Section({ children, title, description, className = '', ...props }: SectionProps) {
  return (
    <section className={`${className}`} {...props}>
      {(title || description) && (
        <div className="flex flex-col gap-1">
          {title && <h2 className="section-title">{title}</h2>}

          {description && <p className="section-description">{description}</p>}
        </div>
      )}

      {children}
    </section>
  );
}

interface InfoContainerProps extends HTMLAttributes<HTMLDivElement> {}

export function InfoContainer({ children, className = '', ...props }: InfoContainerProps) {
  return (
    <div
      className={`
        rounded-lg
        border border-border
        bg-background p-3
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}