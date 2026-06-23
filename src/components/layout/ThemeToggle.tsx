import { useTheme } from '../../lib/theme'
import { IconMoon, IconSun } from '../ui/icons'

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme()
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
      className={
        'inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 ' +
        'text-slate-300 transition-colors hover:bg-slate-800 hover:text-slate-100 ' +
        (className ?? '')
      }
    >
      {theme === 'dark' ? <IconSun className="h-5 w-5" /> : <IconMoon className="h-5 w-5" />}
    </button>
  )
}
