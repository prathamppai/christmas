import { useEffect, useRef } from 'react'
import TreeSequence from './components/TreeSequence.jsx'
import { Letter, Title } from './components/Greeting.jsx'
import Share from './components/Share.jsx'

export default function App() {
  const sceneRef = useRef(null)
  const progress = useRef(0)

  useEffect(() => {
    const scene = sceneRef.current
    let frame = 0

    // 0 when the scene reaches the top of the viewport, 1 once the tree
    // has completed its turn and the page is ready to move on.
    const update = () => {
      frame = 0
      const range = scene.offsetHeight - window.innerHeight
      const top = scene.getBoundingClientRect().top
      progress.current = range > 0 ? Math.min(1, Math.max(0, -top / range)) : 0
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
    <>
      <main className="scene" ref={sceneRef}>
        <div className="stage">
          <div className="copy">
            <Title />
          </div>
          <div className="tree">
            <TreeSequence progress={progress} />
          </div>
        </div>
      </main>
      <Letter />
      <Share />
    </>
  )
}
