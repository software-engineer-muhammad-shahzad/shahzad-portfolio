import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'cyan' | 'blue' | 'gray'
  className?: string
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        variant === 'default' && 'bg-slate-800 text-slate-300 border border-slate-700',
        variant === 'cyan' && 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20',
        variant === 'blue' && 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
        variant === 'gray' && 'bg-slate-700 text-slate-400',
        className,
      )}
    >
      {children}
    </span>
  )
}
