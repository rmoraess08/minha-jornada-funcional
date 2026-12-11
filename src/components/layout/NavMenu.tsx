import { sections } from '../../data/presentation'
import type { Slide } from '../../types/presentation'
import { Modal } from '../ui/Modal'

interface NavMenuProps {
  open: boolean
  onClose: () => void
  slides: Slide[]
  currentIndex: number
  onSelect: (index: number) => void
}

/** Menu completo: todas as seções e seus slides. */
export function NavMenu({ open, onClose, slides, currentIndex, onSelect }: NavMenuProps) {
  return (
    <Modal open={open} onClose={onClose} title="Navegar pela apresentação" variant="full">
      <nav aria-label="Todos os slides" className="mx-auto grid max-w-6xl gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
        {sections.map((section) => {
          const items = slides.map((slide, index) => ({ slide, index })).filter(({ slide }) => slide.section === section.id)
          return (
            <section key={section.id}>
              <p className="eyebrow mb-3 text-lime">
                {section.number} · {section.label}
              </p>
              <ul className="space-y-1">
                {items.map(({ slide, index }) => {
                  const active = index === currentIndex
                  return (
                    <li key={slide.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelect(index)
                          onClose()
                        }}
                        aria-current={active ? 'page' : undefined}
                        className={`w-full cursor-pointer rounded-xl px-3 py-2.5 text-left font-display text-lg font-medium transition-colors ${
                          active ? 'bg-lime text-forest' : 'text-paper/85 hover:bg-paper/8 hover:text-paper'
                        }`}
                      >
                        {slide.title}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </section>
          )
        })}
      </nav>
    </Modal>
  )
}
