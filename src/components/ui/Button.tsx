import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'lg' | 'icon'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  children: ReactNode
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[background-color,color,border-color,opacity,transform] duration-200 ease-out-soft active:scale-[0.97] disabled:pointer-events-none disabled:opacity-35 cursor-pointer select-none'

const variants: Record<Variant, string> = {
  primary: 'bg-lime text-forest hover:bg-paper on-light:bg-forest on-light:text-lime on-light:hover:bg-forest-soft',
  secondary:
    'border border-paper/25 text-paper hover:border-paper/60 hover:bg-paper/5 on-light:border-forest/20 on-light:text-forest on-light:hover:border-forest/50 on-light:hover:bg-forest/5',
  ghost: 'text-paper/80 hover:bg-paper/10 hover:text-paper on-light:text-forest/75 on-light:hover:bg-forest/8 on-light:hover:text-forest',
}

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-14 px-7 text-base',
  icon: 'size-11 text-sm',
}

/** Botão padrão. Cores se adaptam automaticamente a slides claros e escuros. */
export function Button({ variant = 'primary', size = 'md', className = '', type = 'button', children, ...props }: ButtonProps) {
  return (
    <button type={type} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  )
}
