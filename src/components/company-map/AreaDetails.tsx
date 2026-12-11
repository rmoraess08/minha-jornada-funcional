import { ArrowDownLeft, ArrowUpRight, Building2, Handshake, Link2, ListChecks, Sparkles, Target, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { brandHex } from '../../lib/colors'
import type { AreaRelations } from '../../lib/company-graph'
import type { CompanyArea } from '../../types/company'
import { Chip } from '../ui/Chip'
import { Editable, EmptyValue } from '../ui/Editable'

interface AreaDetailsProps {
  area: CompanyArea
  relations: AreaRelations
  onSelectArea: (id: string) => void
}

/** Conteúdo completo de uma área. Usado no painel lateral e no painel inferior (celular). */
export function AreaDetails({ area, relations, onSelectArea }: AreaDetailsProps) {
  const areaChips = (list: CompanyArea[], empty: string) =>
    list.length === 0 ? (
      <EmptyValue>{empty}</EmptyValue>
    ) : (
      <div className="flex flex-wrap gap-2">
        {list.map((a) => (
          <Chip key={a.id} color={a.color} onClick={() => onSelectArea(a.id)} title={`Ver ${a.name}`}>
            {a.name}
          </Chip>
        ))}
      </div>
    )

  const textChips = (list: string[]) =>
    list.length === 0 ? (
      <EmptyValue />
    ) : (
      <div className="flex flex-wrap gap-2">
        {list.map((item) => (
          <Chip key={item}>{item}</Chip>
        ))}
      </div>
    )

  return (
    <div className="space-y-7">
      <InfoBlock icon={Target} label="Finalidade">
        <Editable value={area.purpose} hint="Por que esta área existe." pendingSize="sm" className="text-base leading-relaxed" />
      </InfoBlock>

      <InfoBlock icon={ListChecks} label="Principais responsabilidades">
        {area.responsibilities.length === 0 ? (
          <EmptyValue />
        ) : (
          <ul className="space-y-2">
            {area.responsibilities.map((item) => (
              <li key={item} className="flex gap-2.5 leading-snug">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full" style={{ backgroundColor: brandHex[area.color] }} />
                {item}
              </li>
            ))}
          </ul>
        )}
      </InfoBlock>

      <div className="grid gap-7 sm:grid-cols-2">
        <InfoBlock icon={Users} label="Clientes internos">
          {textChips(area.internalClients)}
        </InfoBlock>
        <InfoBlock icon={Building2} label="Clientes externos">
          {area.externalClients === 'nao-se-aplica' ? <EmptyValue>Não se aplica</EmptyValue> : textChips(area.externalClients)}
        </InfoBlock>
      </div>

      <div className="space-y-5 rounded-2xl border border-paper/10 p-5">
        <InfoBlock icon={Link2} label="Relaciona-se com">
          {areaChips(relations.relatesTo, 'Nenhuma relação cadastrada')}
        </InfoBlock>
        <InfoBlock icon={ArrowUpRight} label="Depende de">
          {areaChips(relations.dependsOn, 'Nenhuma dependência cadastrada')}
        </InfoBlock>
        <InfoBlock icon={ArrowDownLeft} label="Áreas que dependem dela">
          {areaChips(relations.dependents, 'Nenhuma área cadastrada depende dela')}
        </InfoBlock>
      </div>

      <InfoBlock icon={Handshake} label="Contribuição para o negócio">
        <Editable value={area.businessContribution} hint="Como a área gera valor para a empresa." pendingSize="sm" />
      </InfoBlock>

      <InfoBlock icon={Sparkles} label="Contribuição para a experiência do cliente">
        <Editable value={area.customerContribution} hint="Como a área impacta quem é atendido." pendingSize="sm" />
      </InfoBlock>
    </div>
  )
}

function InfoBlock({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: ReactNode }) {
  return (
    <section>
      <h4 className="eyebrow mb-2.5 flex items-center gap-2 text-paper/55">
        <Icon aria-hidden className="size-3.5" />
        {label}
      </h4>
      {children}
    </section>
  )
}
