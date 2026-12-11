import { AnimatePresence, motion } from 'motion/react'
import { useMemo, useState } from 'react'
import { ControlsBar } from '../components/layout/ControlsBar'
import { HelpDialog } from '../components/layout/HelpDialog'
import { NavMenu } from '../components/layout/NavMenu'
import { ProgressBar } from '../components/layout/ProgressBar'
import { TopBar } from '../components/layout/TopBar'
import { PresentationContext } from '../components/presentation/PresentationContext'
import { SlideRenderer } from '../components/presentation/SlideRenderer'
import { sections } from '../data/presentation'
import { useFullscreen } from '../hooks/useFullscreen'
import { useIdle } from '../hooks/useIdle'
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts'
import { useSlideNavigation } from '../hooks/useSlideNavigation'
import { buildSlides } from '../lib/slides'

/** Animação de troca de slides, sensível à direção (avançar/voltar). */
const slideVariants = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 48 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -48 }),
}

/** Página única da apresentação: controla slides, menus e modos de exibição. */
export function PresentationPage() {
  const slides = useMemo(buildSlides, [])
  const nav = useSlideNavigation(slides)
  const fullscreen = useFullscreen()
  const [menuOpen, setMenuOpen] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const [presentationMode, setPresentationMode] = useState(false)
  const idle = useIdle(2500, presentationMode)

  const { slide } = nav
  const section = sections.find((s) => s.id === slide.section) ?? sections[0]
  const progress = slides.length > 1 ? nav.index / (slides.length - 1) : 1

  useKeyboardShortcuts({
    next: nav.next,
    prev: nav.prev,
    first: () => nav.goTo(0),
    last: () => nav.goTo(slides.length - 1),
    toggleFullscreen: fullscreen.toggle,
    togglePresentationMode: () => setPresentationMode((v) => !v),
    toggleHelp: () => setHelpOpen((v) => !v),
  })

  const contextValue = useMemo(() => ({ slides, nav }), [slides, nav])

  return (
    <PresentationContext.Provider value={contextValue}>
      <div className={`relative h-dvh overflow-hidden bg-forest ${presentationMode && idle ? 'cursor-none' : ''}`}>
        <ProgressBar value={progress} theme={slide.theme} />

        <AnimatePresence initial={false}>
          {!presentationMode && (
            <motion.div
              key="topbar"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <TopBar
                theme={slide.theme}
                currentSection={slide.section}
                showLogo={slide.kind !== 'opening'}
                onGoToSection={(id) => nav.goToId(id)}
                onHome={() => nav.goTo(0)}
                onOpenMenu={() => setMenuOpen(true)}
                onOpenHelp={() => setHelpOpen(true)}
                onTogglePresentationMode={() => setPresentationMode(true)}
                fullscreen={fullscreen}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <main className="absolute inset-0">
          <AnimatePresence initial={false} custom={nav.direction}>
            <motion.div
              key={slide.id}
              className="absolute inset-0"
              custom={nav.direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <SlideRenderer slide={slide} />
            </motion.div>
          </AnimatePresence>
        </main>

        <ControlsBar
          theme={slide.theme}
          section={section}
          slideTitle={slide.title}
          index={nav.index}
          total={slides.length}
          onPrev={nav.prev}
          onNext={nav.next}
          isFirst={nav.isFirst}
          isLast={nav.isLast}
          hidden={presentationMode && idle}
          presentationMode={presentationMode}
          onExitPresentationMode={() => setPresentationMode(false)}
        />

        <NavMenu
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          slides={slides}
          currentIndex={nav.index}
          onSelect={nav.goTo}
        />
        <HelpDialog open={helpOpen} onClose={() => setHelpOpen(false)} />
      </div>
    </PresentationContext.Provider>
  )
}
