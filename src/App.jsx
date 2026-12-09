import { useEffect, useRef, useState } from 'react'
import TreeSequence from './components/TreeSequence.jsx'
import {
  CHAPTER_COUNT,
  DesktopGreeting,
  MobileChapters,
} from './components/Greeting.jsx'

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

export default function App() {
  const sceneRef = useRef(null)
  const progress = useRef(0)
  const [chapter, setChapter] = useState(0)

  useEffect(() => {
    const scene = sceneRef.current
    let frame = 0

    // Progress runs from 0 when the scene reaches the top of the viewport
    // to 1 when its sticky stage is scrolled past.
    const update = () => {
      frame = 0
      const range = scene.offsetHeight - window.innerHeight
      const top = scene.getBoundingClientRect().top
      const p = range > 0 ? clamp(-top / range, 0, 1) : 0
      progress.current = p
      scene.style.setProperty('--p', p.toFixed(4))
      setChapter(Math.min(CHAPTER_COUNT - 1, Math.floor(p * CHAPTER_COUNT)))
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return (
    <main className="scene" ref={sceneRef}>
      <div className="stage">
        <section className="copy" aria-label="A Christmas greeting">
          <DesktopGreeting />
          <MobileChapters active={chapter} />
        </section>
        <div className="tree">
          <TreeSequence progress={progress} />
        </div>
      </div>
    </main>
  )
}
