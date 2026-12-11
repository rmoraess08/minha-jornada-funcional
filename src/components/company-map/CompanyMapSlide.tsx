import { Network } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { companyAreas } from '../../data/company-areas'
import { companyMapIntro } from '../../data/presentation'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { getRelations } from '../../lib/company-graph'
import { SlideFrame } from '../layout/SlideFrame'
import { Reveal } from '../presentation/Reveal'
import { EmptyState, FilePath } from '../ui/EmptyState'
import { Modal } from '../ui/Modal'
import { Notice } from '../ui/Notice'
import { SectionHeader } from '../ui/SectionHeader'
import { AreaDetails } from './AreaDetails'
import { AreaHeader } from './AreaHeader'
import { AreaList } from './AreaList'
import { AreaPanel } from './AreaPanel'
import { MapCanvas } from './MapCanvas'
import { MapLegend } from './MapLegend'

/** Seção 03 — Mapa interativo das áreas da empresa. */
export function CompanyMapSlide() {
  const areas = companyAreas
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const selected = areas.find((a) => a.id === selectedId) ?? null
  const relations = useMemo(() => (selectedId ? getRelations(selectedId, areas) : null), [selectedId, areas])
  const connectedTo = useCallback((id: string) => getRelations(id, areas).connectedIds, [areas])
  const hasExamples = areas.some((a) => a.isExample)

  // Esc fecha o painel lateral (no celular, o próprio modal trata o Esc).
  useEffect(() => {
    if (!selectedId || !isDesktop) return
    const onKeyDown = (event: KeyboardEvent) => {
      // Com um menu/modal aberto, o Esc pertence a ele.
      if (event.key === 'Escape' && !document.querySelector('dialog[open]')) setSelectedId(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedId, isDesktop])

  return (
    <SlideFrame theme="dark" label="Mapa da empresa">
      <Reveal>
        <SectionHeader
          eyebrow={companyMapIntro.eyebrow}
          title={companyMapIntro.title}
          description={companyMapIntro.description}
          aside={isDesktop ? undefined : <MapLegend />}
        />
      </Reveal>

      {hasExamples && (
        <Reveal delay={0.1} className="mt-5">
          <Notice>
            <strong>Estrutura de exemplo.</strong> As áreas exibidas são ilustrativas e não representam departamentos reais.
            Cadastre as áreas em <FilePath>src/data/company-areas.ts</FilePath>.
          </Notice>
        </Reveal>
      )}

      <Reveal delay={0.15} className="mt-5 flex min-h-0 flex-1 flex-col">
        {areas.length === 0 ? (
          <EmptyState icon={Network} title="Nenhuma área cadastrada">
            Adicione as áreas da empresa em <FilePath>src/data/company-areas.ts</FilePath> para montar o mapa.
          </EmptyState>
        ) : isDesktop ? (
          // O contêiner relativo + grade absoluta fixa a altura do mapa no espaço
          // disponível: o painel rola por dentro em vez de esticar o mapa.
          <div className="relative min-h-[440px] flex-1">
            <div className="absolute inset-0 grid grid-cols-[minmax(0,1fr)_380px] gap-5 xl:grid-cols-[minmax(0,1fr)_420px]">
              <MapCanvas areas={areas} selectedId={selectedId} connectedTo={connectedTo} onSelect={setSelectedId} />
              <AreaPanel
                area={selected}
                relations={relations}
                totalAreas={areas.length}
                onSelectArea={setSelectedId}
                onClose={() => setSelectedId(null)}
              />
            </div>
          </div>
        ) : (
          <>
            <AreaList areas={areas} connectionCount={(id) => connectedTo(id).size} onSelect={setSelectedId} />
            <Modal open={selected !== null} onClose={() => setSelectedId(null)} title="Detalhes da área" variant="sheet">
              {selected && relations && (
                <div className="space-y-6">
                  <AreaHeader area={selected} />
                  <AreaDetails area={selected} relations={relations} onSelectArea={setSelectedId} />
                </div>
              )}
            </Modal>
          </>
        )}
      </Reveal>
    </SlideFrame>
  )
}
