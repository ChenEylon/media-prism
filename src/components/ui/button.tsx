import * as React from 'react'
import { cn } from '../../lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost'
  size?: 'default' | 'sm' | 'lg'
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 disabled:pointer-events-none disabled:opacity-50',
          {
            'bg-cyan-400 text-slate-950 hover:bg-cyan-300 shadow-sm': variant === 'default',
            'border border-slate-600 bg-transparent text-slate-200 hover:bg-slate-800 hover:text-slate-100': variant === 'outline',
            'bg-transparent text-slate-400 hover:bg-slate-800 hover:text-slate-100': variant === 'ghost',
          },
          {
            'h-9 px-4 py-2 text-sm': size === 'default',
            'h-7 px-3 text-xs': size === 'sm',
            'h-11 px-8 text-base': size === 'lg',
          },
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button }
