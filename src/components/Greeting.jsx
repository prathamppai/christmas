import { Fragment } from 'react'

export const CHAPTER_COUNT = 4

const PARAGRAPHS = [
  'To everyone who has been part of our journey, supported our creations, shared a moment with us or simply crossed paths with us this year, this little Christmas greeting is for you.',
  'May your days be filled with warmth, your homes with happiness and your hearts with a little extra magic. May the coming year bring new beginnings, beautiful memories, unexpected opportunities and countless reasons to smile.',
  'Wherever you are and whatever this year has brought you, we hope this Christmas reminds you that even the smallest moments can mean the most.',
]

const CLOSING = 'With warmth, creativity and a little Christmas magic,'
const SIGNATURE = 'Bablade Studios'

// Scroll positions (0–1) at which each line of the desktop message starts to appear.
const MESSAGE_START = [0.16, 0.34, 0.54]

function Title() {
  return (
    <h1 className="title">
      <span>Merry</span>
      <span>
        <em>Christmas.</em>
      </span>
    </h1>
  )
}

// Desktop: the full letter, revealed line by line as the visitor scrolls.
export function DesktopGreeting() {
  return (
    <div className="greeting-desktop">
      <div className="reveal" style={{ '--d': 0 }}>
        <Title />
      </div>
      <p className="from reveal" style={{ '--d': 0.07 }}>
        FROM BABLADE STUDIOS
      </p>
      <div className="rule reveal" style={{ '--d': 0.11 }} />
      <div className="message">
        {PARAGRAPHS.map((text, i) => (
          <p key={i} className="reveal" style={{ '--d': MESSAGE_START[i] }}>
            {text}
          </p>
        ))}
        <p className="closing reveal" style={{ '--d': 0.72 }}>
          {CLOSING}
        </p>
        <p className="signature reveal" style={{ '--d': 0.8 }}>
          {SIGNATURE}
        </p>
      </div>
    </div>
  )
}

// Mobile: the letter is split into chapters that cross-fade in the lower
// part of the screen while the tree turns above them.
export function MobileChapters({ active }) {
  const chapters = [
    <Fragment key="opening">
      <Title />
      <p className="from">FROM BABLADE STUDIOS</p>
    </Fragment>,
    <p key="first">{PARAGRAPHS[0]}</p>,
    <p key="second">{PARAGRAPHS[1]}</p>,
    <Fragment key="closing">
      <p>{PARAGRAPHS[2]}</p>
      <p className="closing">{CLOSING}</p>
      <p className="signature">{SIGNATURE}</p>
    </Fragment>,
  ]

  return (
    <div className="chapters">
      {chapters.map((content, i) => (
        <div key={i} className={`chapter${i === active ? ' is-active' : ''}`}>
          {content}
        </div>
      ))}
    </div>
  )
}
