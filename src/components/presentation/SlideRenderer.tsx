import type { Slide } from '../../types/presentation'
import { CompanyMapSlide } from '../company-map/CompanyMapSlide'
import { ConnectionsSlide } from '../connections/ConnectionsSlide'
import { JourneyChapterSlide } from '../journey/JourneyChapterSlide'
import { JourneyIntroSlide } from '../journey/JourneyIntroSlide'
import { JourneyReflectionSlide } from '../journey/JourneyReflectionSlide'
import { ClosingSlide } from './ClosingSlide'
import { OpeningSlide } from './OpeningSlide'

/** Escolhe o componente de cada tipo de slide. */
export function SlideRenderer({ slide }: { slide: Slide }) {
  switch (slide.kind) {
    case 'opening':
      return <OpeningSlide />
    case 'journey-intro':
      return <JourneyIntroSlide />
    case 'journey-chapter':
      return <JourneyChapterSlide chapterIndex={slide.chapterIndex} />
    case 'journey-reflection':
      return <JourneyReflectionSlide />
    case 'company-map':
      return <CompanyMapSlide />
    case 'connections':
      return <ConnectionsSlide />
    case 'closing':
      return <ClosingSlide />
  }
}
