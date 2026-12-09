import { useEffect, useRef } from 'react'

const PARAGRAPHS = [
  'To everyone who has been part of our journey, supported our creations, shared a moment with us or simply crossed paths with us this year, this little Christmas greeting is for you.',
  'May your days be filled with warmth, your homes with happiness and your hearts with a little extra magic. May the coming year bring new beginnings, beautiful memories, unexpected opportunities and countless reasons to smile.',
  'Wherever you are and whatever this year has brought you, we hope this Christmas reminds you that even the smallest moments can mean the most.',
]

const CLOSING = 'With warmth, creativity and a little Christmas magic,'
const SIGNATURE = 'Bablade Studios'

// Shown alone while the tree turns.
export function Title() {
  return (
    <h1 className="title">
      <span>Merry</span>
      <span>
        <em>Christmas.</em>
      </span>
    </h1>
  )
}

// Appears after the tree animation finishes. Its lines fade in once it
// scrolls into view.
export function Letter() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-in')
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="letter" ref={ref} aria-label="A thank you message">
      <p className="from" style={{ '--i': 0 }}>
        FROM BABLADE STUDIOS
      </p>
      <div className="rule" style={{ '--i': 1 }} />
      <div className="message">
        {PARAGRAPHS.map((text, i) => (
          <p key={i} style={{ '--i': i + 2 }}>
            {text}
          </p>
        ))}
        <p className="closing" style={{ '--i': PARAGRAPHS.length + 2 }}>
          {CLOSING}
        </p>
        <p className="signature" style={{ '--i': PARAGRAPHS.length + 3 }}>
          {SIGNATURE}
        </p>
      </div>
    </section>
  )
}
