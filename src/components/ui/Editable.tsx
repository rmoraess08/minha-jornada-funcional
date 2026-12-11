import { PencilLine } from 'lucide-react'
import type { ElementType } from 'react'
import { isFilled } from '../../lib/text'
import type { EditableText } from '../../types/content'

type PendingSize = 'sm' | 'md' | 'lg'
/**
 * Tom do bloco "A preencher":
 * - 'auto': segue o tema do slide;
 * - 'on-color': cartões coloridos da paleta (amarelo, lilás...);
 * - 'on-dark': cartões verde-escuros dentro de slides claros.
 */
type PendingTone = 'auto' | 'on-color' | 'on-dark'

interface EditableProps {
  /** Texto vindo de src/data. `null` mostra o bloco "A preencher". */
  value: EditableText
  /** Orientação mostrada enquanto o conteúdo não foi preenchido. */
  hint: string
  /** Elemento usado quando há texto (p, h2, blockquote...). */
  as?: ElementType
  className?: string
  /** Tamanho do bloco "A preencher". */
  pendingSize?: PendingSize
  pendingTone?: PendingTone
}

/**
 * Exibe um texto editável. Quebras de linha ("\n\n") viram parágrafos.
 * Sem texto, mostra um bloco tracejado claramente identificado como pendente.
 */
export function Editable({
  value,
  hint,
  as: Tag = 'p',
  className = '',
  pendingSize = 'md',
  pendingTone = 'auto',
}: EditableProps) {
  if (!isFilled(value)) return <PendingBlock hint={hint} size={pendingSize} tone={pendingTone} />

  const paragraphs = value.split(/\n{2,}/)
  if (paragraphs.length === 1) return <Tag className={className}>{value}</Tag>
  return (
    <div className="space-y-4">
      {paragraphs.map((text, i) => (
        <Tag key={i} className={className}>
          {text}
        </Tag>
      ))}
    </div>
  )
}

const pendingSizes: Record<PendingSize, string> = {
  sm: 'px-3.5 py-3 text-sm gap-2',
  md: 'px-5 py-4 text-base gap-2.5',
  lg: 'px-6 py-6 text-lg md:text-xl gap-3',
}

const pendingTones: Record<PendingTone, { box: string; badge: string }> = {
  auto: {
    box: 'border-paper/30 bg-paper/[0.03] text-paper/70 on-light:border-forest/30 on-light:bg-forest/[0.03] on-light:text-forest/70',
    badge: 'bg-lime text-forest on-light:bg-forest on-light:text-lime',
  },
  'on-color': {
    box: 'border-forest/35 text-forest/80',
    badge: 'bg-forest text-lime',
  },
  'on-dark': {
    box: 'border-paper/30 text-paper/70',
    badge: 'bg-lime text-forest',
  },
}

/** Bloco visual de conteúdo pendente. */
export function PendingBlock({ hint, size = 'md', tone = 'auto' }: { hint: string; size?: PendingSize; tone?: PendingTone }) {
  return (
    <div className={`flex flex-col items-start rounded-2xl border border-dashed ${pendingTones[tone].box} ${pendingSizes[size]}`}>
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.7rem] font-bold tracking-wider uppercase ${pendingTones[tone].badge}`}
      >
        <PencilLine aria-hidden className="size-3" />
        A preencher
      </span>
      <span className="leading-snug">{hint}</span>
    </div>
  )
}

/** Indicação curta para listas vazias ("Ainda não cadastrado"). */
export function EmptyValue({ children = 'Ainda não cadastrado' }: { children?: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-dashed border-current/30 px-3 py-1 text-sm italic opacity-70">
      {children}
    </span>
  )
}
