import { Pause, Play, Workflow } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { companyAreas } from '../../data/company-areas'
import { workFlows } from '../../data/connections'
import { connectionsIntro } from '../../data/presentation'
import { indexAreas } from '../../lib/company-graph'
import { SlideFrame } from '../layout/SlideFrame'
import { Reveal } from '../presentation/Reveal'
import { Button } from '../ui/Button'
import { Chip } from '../ui/Chip'
import { Editable, EmptyValue } from '../ui/Editable'
import { EmptyState, FilePath } from '../ui/EmptyState'
import { Notice } from '../ui/Notice'
import { SectionHeader } from '../ui/SectionHeader'
import { FlowDiagram } from './FlowDiagram'
import { FlowTabs } from './FlowTabs'
import { resolveSteps } from './flow-utils'

/** Tempo de cada etapa ao "percorrer o fluxo", em ms. */
const STEP_DURATION = 1400

/** Seção 04 — Conexões entre as áreas (fluxos de trabalho). */
export function ConnectionsSlide() {
  const [flowId, setFlowId] = useState(workFlows[0]?.id ?? null)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const flow = workFlows.find((f) => f.id === flowId) ?? null

  const steps = useMemo(() => (flow ? resolveSteps(flow.steps, companyAreas) : []), [flow])
  const dependencies = useMemo(() => {
    const byId = indexAreas(companyAreas)
    return (flow?.dependencies ?? []).map((id) => ({ id, area: byId.get(id) }))
  }, [flow])

  // Reprodução: destaca cada etapa e, por fim, o resultado; depois para.
  const playing = activeIndex !== null
  useEffect(() => {
    if (activeIndex === null) return
    const timer = window.setTimeout(() => {
      setActiveIndex((i) => (i === null || i >= steps.length ? null : i + 1))
    }, STEP_DURATION)
    return () => window.clearTimeout(timer)
  }, [activeIndex, steps.length])

  const selectFlow = (id: string) => {
    setFlowId(id)
    setActiveIndex(null)
  }

  return (
    <SlideFrame theme="light" label="Conexões entre as áreas">
      <Reveal>
        <SectionHeader
          eyebrow={connectionsIntro.eyebrow}
          title={connectionsIntro.title}
          description={connectionsIntro.description}
          aside={
            flow && steps.length > 0 ? (
              <Button variant="secondary" onClick={() => setActiveIndex(playing ? null : 0)}>
                {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
                {playing ? 'Parar' : 'Percorrer fluxo'}
              </Button>
            ) : undefined
          }
        />
      </Reveal>

      {!flow ? (
        <Reveal delay={0.15} className="mt-10 flex flex-1 flex-col">
          <EmptyState icon={Workflow} title="Nenhum fluxo cadastrado">
            Cadastre os fluxos de trabalho em <FilePath>src/data/connections.ts</FilePath>.
          </EmptyState>
        </Reveal>
      ) : (
        <>
          {(workFlows.length > 1 || flow.isExample) && (
            <Reveal delay={0.1} className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {workFlows.length > 1 ? <FlowTabs flows={workFlows} activeId={flow.id} onSelect={selectFlow} /> : <span />}
              {flow.isExample && (
                <Notice>
                  <strong>Fluxo de exemplo</strong>, apenas estrutural. Cadastre os fluxos reais em{' '}
                  <FilePath>src/data/connections.ts</FilePath>.
                </Notice>
              )}
            </Reveal>
          )}

          <Reveal delay={0.18} className="mt-8">
            <h3 className="mb-5 font-display text-2xl font-semibold md:text-3xl">{flow.title}</h3>
            {steps.length === 0 ? (
              <EmptyState icon={Workflow} title="Fluxo sem etapas">
                Adicione etapas em <FilePath>steps</FilePath> no arquivo <FilePath>src/data/connections.ts</FilePath>.
              </EmptyState>
            ) : (
              <FlowDiagram steps={steps} customerOutcome={flow.customerOutcome} activeIndex={activeIndex} />
            )}
          </Reveal>

          <Reveal delay={0.26} className="mt-8 grid gap-6 border-t border-forest/12 pt-7 md:grid-cols-2">
            <section>
              <h4 className="eyebrow mb-3 text-forest/60">Sobre o fluxo</h4>
              <Editable value={flow.description} hint="Descreva o objetivo deste fluxo." pendingSize="sm" className="text-base leading-relaxed text-forest/85" />
            </section>
            <section>
              <h4 className="eyebrow mb-3 text-forest/60">Dependências</h4>
              {dependencies.length === 0 ? (
                <EmptyValue>Nenhuma dependência cadastrada</EmptyValue>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {dependencies.map(({ id, area }) => (
                    <Chip key={id} color={area?.color}>
                      {area ? area.name : `${id} (não encontrada)`}
                    </Chip>
                  ))}
                </div>
              )}
            </section>
          </Reveal>
        </>
      )}
    </SlideFrame>
  )
}
