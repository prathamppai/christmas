import { useEffect, useRef, useState } from 'react'
import { FRAME_COUNT, createFrameLoader } from '../lib/frameLoader.js'

// Draws the scroll-driven frame sequence. `progress` is a ref holding a
// 0–1 value, so scrolling never triggers React re-renders.
export default function TreeSequence({ progress }) {
  const canvasRef = useRef(null)
  const [status, setStatus] = useState({ loaded: 0, missing: 0, done: false })

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const loader = createFrameLoader({ onUpdate: setStatus })
    let raf = 0
    let drawn = -1

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      canvas.width = Math.max(1, Math.round(rect.width * dpr))
      canvas.height = Math.max(1, Math.round(rect.height * dpr))
      drawn = -1
    }

    const draw = (index) => {
      const img = loader.frame(index)
      const { width, height } = canvas
      // Contain the frame fully inside the canvas, with a little breathing room.
      const scale =
        Math.min(width / img.naturalWidth, height / img.naturalHeight) * 0.96
      const w = img.naturalWidth * scale
      const h = img.naturalHeight * scale
      ctx.clearRect(0, 0, width, height)
      ctx.drawImage(img, (width - w) / 2, (height - h) / 2, w, h)
      drawn = index
    }

    const tick = () => {
      const target = Math.min(
        FRAME_COUNT - 1,
        Math.floor(progress.current * FRAME_COUNT),
      )
      const index = loader.nearestLoaded(target)
      if (index !== -1 && index !== drawn) draw(index)
      raf = requestAnimationFrame(tick)
    }

    resize()
    window.addEventListener('resize', resize)
    loader.start()
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      loader.cancel()
    }
  }, [progress])

  return (
    <div className="tree-stage">
      <canvas
        ref={canvasRef}
        className="tree-canvas"
        role="img"
        aria-label="A Christmas tree that turns as you scroll"
      />
      {status.loaded === 0 && (
        <div className="tree-empty" role="status">
          <span className="ring" aria-hidden="true" />
          <p>
            {status.done
              ? 'The tree frames are not in place yet.'
              : 'Gathering the tree…'}
          </p>
        </div>
      )}
    </div>
  )
}
