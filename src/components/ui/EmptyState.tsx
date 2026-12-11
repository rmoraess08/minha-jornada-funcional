import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  children: ReactNode
}

/** Estado vazio com orientação de onde cadastrar o conteúdo. */
export function EmptyState({ icon: Icon, title, children }: EmptyStateProps) {
  return (
    <div className="flex h-full min-h-64 flex-col items-center justify-center rounded-3xl border border-dashed border-paper/25 p-10 text-center on-light:border-forest/25">
      <span className="mb-5 grid size-14 place-items-center rounded-2xl bg-lime text-forest on-light:bg-forest on-light:text-lime">
        <Icon aria-hidden className="size-6" />
      </span>
      <h3 className="font-display text-2xl font-semibold">{title}</h3>
      <div className="mt-2 max-w-md text-sm opacity-75 md:text-base">{children}</div>
    </div>
  )
}

/** Caminho de arquivo formatado como código. */
export function FilePath({ children }: { children: string }) {
  return <code className="rounded-md bg-paper/10 px-1.5 py-0.5 font-mono text-[0.85em] on-light:bg-forest/10">{children}</code>
}
