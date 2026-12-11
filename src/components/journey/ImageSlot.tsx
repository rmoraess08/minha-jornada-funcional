import { ImageIcon } from 'lucide-react'
import { assetUrl } from '../../lib/assets'
import type { ContentImage } from '../../types/content'

/**
 * Espaço para imagem do capítulo. Sem imagem cadastrada, mostra um
 * quadro reservado indicando onde adicionar o arquivo.
 */
export function ImageSlot({ image }: { image: ContentImage | null }) {
  if (image) {
    return (
      <figure className="overflow-hidden rounded-3xl bg-paper-deep">
        <img src={assetUrl(image.src)} alt={image.alt} className="aspect-[4/3] w-full object-cover" loading="lazy" />
        {image.caption && <figcaption className="px-5 py-3 text-sm opacity-70">{image.caption}</figcaption>}
      </figure>
    )
  }

  return (
    <div className="flex aspect-[16/9] flex-col items-center justify-center gap-2 rounded-3xl border border-dashed border-forest/25 bg-forest/[0.03] p-6 text-center text-forest/60 lg:aspect-[4/3]">
      <ImageIcon aria-hidden className="size-7" />
      <p className="text-sm font-semibold">Espaço reservado para imagem</p>
      <p className="text-xs">
        Adicione em <code className="font-mono">image</code> no arquivo src/data/journey.ts
      </p>
    </div>
  )
}
