import { MotionConfig } from 'motion/react'
import { PresentationPage } from './pages/PresentationPage'

/** Respeita a preferência do sistema por menos movimento. */
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PresentationPage />
    </MotionConfig>
  )
}
