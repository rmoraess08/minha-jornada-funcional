import type { WorkFlow } from '../../types/connections'

interface FlowTabsProps {
  flows: WorkFlow[]
  activeId: string
  onSelect: (id: string) => void
}

/** Seletor de fluxos (exibido quando há mais de um fluxo cadastrado). */
export function FlowTabs({ flows, activeId, onSelect }: FlowTabsProps) {
  return (
    <div role="tablist" aria-label="Fluxos de trabalho" className="flex flex-wrap gap-2">
      {flows.map((flow) => {
        const active = flow.id === activeId
        return (
          <button
            key={flow.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(flow.id)}
            className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              active ? 'bg-forest text-lime' : 'border border-forest/15 text-forest/75 hover:border-forest/40 hover:text-forest'
            }`}
          >
            {flow.title}
          </button>
        )
      })}
    </div>
  )
}
