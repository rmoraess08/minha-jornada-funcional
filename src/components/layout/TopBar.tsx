import { Keyboard, Maximize, Menu, Minimize, Presentation } from 'lucide-react'
import { sections } from '../../data/presentation'
import type { SectionId, SlideTheme } from '../../types/presentation'
import { BrandLogo } from '../ui/BrandLogo'
import { IconButton } from './IconButton'

interface TopBarProps {
  theme: SlideTheme
  currentSection: SectionId
  showLogo: boolean
  onGoToSection: (id: SectionId) => void
  onHome: () => void
  onOpenMenu: () => void
  onOpenHelp: () => void
  onTogglePresentationMode: () => void
  fullscreen: { isSupported: boolean; isFullscreen: boolean; toggle: () => void }
}

/** Barra superior: logotipo, menu de seções e ações da apresentação. */
export function TopBar(props: TopBarProps) {
  const { theme, currentSection, showLogo, fullscreen } = props

  return (
    <header
      data-theme={theme}
      className="pointer-events-none absolute inset-x-0 top-0 z-30 text-paper transition-colors duration-500 on-light:text-forest"
    >
      <div aria-hidden className="absolute inset-0 bg-linear-to-b from-forest from-50% to-transparent on-light:from-paper" />
      <div className="relative mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 md:px-12 lg:px-16">
        <div className="pointer-events-auto min-w-0">
          <button
            type="button"
            onClick={props.onHome}
            aria-label="Voltar para a abertura"
            className={`cursor-pointer rounded-lg transition-opacity duration-300 ${showLogo ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
            tabIndex={showLogo ? 0 : -1}
          >
            <BrandLogo theme={theme} className="w-32 md:w-36" />
          </button>
        </div>

        <nav aria-label="Seções" className="pointer-events-auto hidden items-center gap-1 rounded-full border border-paper/10 bg-forest/40 p-1 backdrop-blur-md on-light:border-forest/10 on-light:bg-paper/60 xl:flex">
          {sections.map((section) => {
            const active = section.id === currentSection
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => props.onGoToSection(section.id)}
                aria-current={active ? 'step' : undefined}
                className={`cursor-pointer rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-lime text-forest on-light:bg-forest on-light:text-lime'
                    : 'text-paper/70 hover:text-paper on-light:text-forest/70 on-light:hover:text-forest'
                }`}
              >
                <span className="mr-1.5 tabular-nums opacity-60">{section.number}</span>
                {section.label}
              </button>
            )
          })}
        </nav>

        <div className="pointer-events-auto flex items-center gap-1">
          <IconButton label="Atalhos de teclado (?)" onClick={props.onOpenHelp} className="hidden md:grid">
            <Keyboard className="size-[18px]" />
          </IconButton>
          <IconButton label="Modo apresentação (P)" onClick={props.onTogglePresentationMode}>
            <Presentation className="size-[18px]" />
          </IconButton>
          {fullscreen.isSupported && (
            <IconButton
              label={fullscreen.isFullscreen ? 'Sair da tela cheia (F)' : 'Tela cheia (F)'}
              onClick={fullscreen.toggle}
            >
              {fullscreen.isFullscreen ? <Minimize className="size-[18px]" /> : <Maximize className="size-[18px]" />}
            </IconButton>
          )}
          <IconButton label="Abrir menu" onClick={props.onOpenMenu}>
            <Menu className="size-[18px]" />
          </IconButton>
        </div>
      </div>
    </header>
  )
}
