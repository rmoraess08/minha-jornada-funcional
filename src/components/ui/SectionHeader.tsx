import type { ReactNode } from 'react'

interface SectionHeaderProps {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  /** Conteúdo extra à direita (ex.: legenda). */
  aside?: ReactNode
  className?: string
}

/** Cabeçalho padrão das seções: rótulo, título e descrição curta. */
export function SectionHeader({ eyebrow, title, description, aside, className = '' }: SectionHeaderProps) {
  return (
    <header className={`flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between ${className}`}>
      <div className="max-w-3xl">
        <p className="eyebrow mb-3 text-lime on-light:text-plum">{eyebrow}</p>
        <h2 className="font-display text-4xl leading-[1.02] font-semibold tracking-tight text-balance md:text-5xl">
          {title}
        </h2>
        {description && <p className="mt-3 max-w-xl text-base text-pretty opacity-75 md:text-lg">{description}</p>}
      </div>
      {aside}
    </header>
  )
}
