import { cn } from '../../lib/cn'

/**
 * Símbolo oficial On Way: três barras ascendentes (movimento, progresso, "on the way"),
 * em degradê azul. SVG da marca real. Visível tanto no tema escuro quanto no claro.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src="/brand/onway-symbol-color.svg"
      alt=""
      aria-hidden="true"
      className={cn('h-8 w-8 shrink-0', className)}
    />
  )
}

/**
 * Marca On Way Tech: símbolo + wordmark "ONWAY" (ON leve, WAY forte, como no logo)
 * com "Tech" em destaque. O texto usa a rampa neutra, então adapta sozinho ao tema.
 */
export function Logo({ className, showText = true }: { className?: string; showText?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark />
      {showText && (
        <span className="text-lg font-bold tracking-tight text-slate-50">
          <span className="font-semibold">ON</span>WAY <span className="ow-gradient-text">Tech</span>
        </span>
      )}
    </span>
  )
}
