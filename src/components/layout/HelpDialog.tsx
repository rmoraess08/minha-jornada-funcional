import { Modal } from '../ui/Modal'

const shortcuts: { keys: string[]; description: string }[] = [
  { keys: ['→', 'PageDown', 'Espaço'], description: 'Próximo slide' },
  { keys: ['←', 'PageUp'], description: 'Slide anterior' },
  { keys: ['Home', 'End'], description: 'Primeiro / último slide' },
  { keys: ['F'], description: 'Tela cheia' },
  { keys: ['P'], description: 'Modo apresentação (esconde a interface)' },
  { keys: ['Esc'], description: 'Fechar painel ou menu' },
  { keys: ['?'], description: 'Mostrar esta ajuda' },
]

/** Lista de atalhos de teclado. */
export function HelpDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} title="Atalhos de teclado">
      <dl className="space-y-3">
        {shortcuts.map((item) => (
          <div key={item.description} className="flex items-center justify-between gap-6">
            <dt className="text-paper/80">{item.description}</dt>
            <dd className="flex shrink-0 gap-1.5">
              {item.keys.map((key) => (
                <kbd key={key} className="rounded-lg border border-paper/20 bg-paper/5 px-2 py-1 font-sans text-xs font-semibold">
                  {key}
                </kbd>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Modal>
  )
}
