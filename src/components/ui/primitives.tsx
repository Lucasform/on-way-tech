import { cn } from '../../lib/cn'
import { Reveal } from './Reveal'

/** Container central com largura máxima e padding responsivo. */
export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('ow-container', className)}>{children}</div>
}

/**
 * Seção vertical com espaçamento amplo. O conteúdo entra com um leve movimento
 * (fade + subida) ao aparecer no scroll, a menos que `reveal={false}`.
 */
export function Section({
  id,
  className,
  children,
  reveal = true,
}: {
  id?: string
  className?: string
  children: React.ReactNode
  reveal?: boolean
}) {
  return (
    <section id={id} className={cn('py-24 sm:py-32', className)}>
      {reveal ? <Reveal>{children}</Reveal> : children}
    </section>
  )
}

/** Texto com gradiente brand → accent. */
export function GradientText({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn('ow-gradient-text', className)}>{children}</span>
}

export function Card({
  className,
  children,
  interactive,
}: {
  className?: string
  children: React.ReactNode
  interactive?: boolean
}) {
  return (
    <div
      className={cn(
        'rounded-card border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-sm',
        interactive &&
          'transition-all duration-300 hover:-translate-y-1 hover:border-brand-700/60 hover:shadow-xl hover:shadow-brand-950/30',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function Badge({
  children,
  className,
  variant = 'brand',
}: {
  children: React.ReactNode
  className?: string
  variant?: 'brand' | 'accent' | 'neutral' | 'success'
}) {
  const variants = {
    brand: 'bg-brand-500/10 text-brand-300 border-brand-500/20',
    accent: 'bg-accent-500/10 text-accent-300 border-accent-500/20',
    neutral: 'bg-slate-800 text-slate-300 border-slate-700',
    success: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
  }
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium',
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}

/** Cabeçalho de seção: eyebrow + título + descrição, centralizado. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  align = 'center',
}: {
  eyebrow?: string
  title: React.ReactNode
  description?: React.ReactNode
  className?: string
  align?: 'center' | 'left'
}) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className,
      )}
    >
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-400">{eyebrow}</p>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-lg leading-relaxed text-slate-400">{description}</p>}
    </div>
  )
}
