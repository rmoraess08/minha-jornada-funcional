import { X } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'

type ModalVariant = 'center' | 'sheet' | 'full'

interface ModalProps {
  open: boolean
  onClose: () => void
  /** Título exibido e usado como nome acessível. */
  title: string
  children: ReactNode
  variant?: ModalVariant
}

const variantClasses: Record<ModalVariant, string> = {
  center: 'm-auto w-[min(92vw,560px)] rounded-3xl',
  // Painel que sobe da parte inferior (celulares).
  sheet: 'mx-0 mt-auto mb-0 w-full max-w-none rounded-t-3xl max-h-[88dvh]',
  full: 'm-0 h-dvh max-h-none w-full max-w-none',
}

/**
 * Modal acessível baseado no elemento nativo <dialog>:
 * prende o foco, fecha com Esc e ao clicar fora do conteúdo.
 */
export function Modal({ open, onClose, title, children, variant = 'center' }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose()
      }}
      className={`bg-forest p-0 text-paper shadow-2xl backdrop:bg-forest/75 backdrop:backdrop-blur-sm open:animate-[modal-in_240ms_cubic-bezier(0.22,1,0.36,1)] ${variantClasses[variant]}`}
    >
      <div className="flex max-h-[inherit] flex-col">
        <div className="flex items-center justify-between gap-4 border-b border-paper/10 px-6 py-4 md:px-8">
          <h2 className="font-display text-xl font-semibold">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="grid size-10 cursor-pointer place-items-center rounded-full text-paper/80 transition-colors hover:bg-paper/10 hover:text-paper"
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <div className="slide-scroll overflow-y-auto px-6 py-6 md:px-8">{children}</div>
      </div>
    </dialog>
  )
}
