import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'gradient'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ' +
  'focus-visible:ring-offset-slate-950 disabled:opacity-50 disabled:pointer-events-none select-none'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-brand-600 text-white hover:bg-brand-500 active:bg-brand-700 shadow-lg shadow-brand-900/30',
  secondary: 'bg-slate-800 text-slate-100 hover:bg-slate-700 border border-slate-700',
  ghost: 'bg-transparent text-slate-200 hover:bg-slate-800',
  gradient:
    'bg-gradient-to-r from-brand-600 to-accent-500 text-white hover:from-brand-500 hover:to-accent-400 ' +
    'shadow-lg shadow-brand-900/40 hover:shadow-xl hover:shadow-brand-900/50',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-base py-3.5',
}

interface CommonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

export interface ButtonProps
  extends CommonProps,
    ButtonHTMLAttributes<HTMLButtonElement> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', fullWidth, leftIcon, rightIcon, className, children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(base, variants[variant], sizes[size], fullWidth && 'w-full', className)}
      {...props}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  ),
)
Button.displayName = 'Button'

/** Variante que renderiza como link interno (react-router) ou externo (<a>). */
export interface LinkButtonProps extends CommonProps {
  to?: string
  href?: string
  className?: string
  children?: React.ReactNode
  target?: string
  rel?: string
  onClick?: () => void
}

export function LinkButton({
  to,
  href,
  variant = 'primary',
  size = 'md',
  fullWidth,
  leftIcon,
  rightIcon,
  className,
  children,
  ...props
}: LinkButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], fullWidth && 'w-full', className)
  const inner = (
    <>
      {leftIcon}
      {children}
      {rightIcon}
    </>
  )
  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {inner}
      </Link>
    )
  }
  return (
    <a href={href} className={classes} {...props}>
      {inner}
    </a>
  )
}
