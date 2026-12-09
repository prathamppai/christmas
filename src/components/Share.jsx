import { useState } from 'react'

const MESSAGE = 'Merry Christmas from Bablade Studios'

export default function Share() {
  const [notice, setNotice] = useState('')
  const url = typeof window !== 'undefined' ? window.location.href : ''
  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function'

  // Opens the phone's own share sheet (WhatsApp, Messages, Instagram…).
  const nativeShare = async () => {
    try {
      await navigator.share({ title: 'Merry Christmas', text: MESSAGE, url })
    } catch {
      // The visitor closed the share sheet. Nothing to do.
    }
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setNotice('Link copied')
    } catch {
      setNotice('Could not copy. Copy the link from the address bar.')
    }
  }

  // Instagram has no web share link, so copy the greeting link and open
  // Instagram for the visitor to paste it into a story or message.
  const shareToInstagram = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setNotice('Link copied. Paste it into your Instagram story or message.')
    } catch {
      setNotice('Copy the link from the address bar, then paste it on Instagram.')
    }
    window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer')
  }

  const links = [
    {
      label: 'WhatsApp',
      href: `https://wa.me/?text=${encodeURIComponent(`${MESSAGE} ${url}`)}`,
      external: true,
    },
    {
      label: 'X',
      href: `https://x.com/intent/post?text=${encodeURIComponent(MESSAGE)}&url=${encodeURIComponent(url)}`,
      external: true,
    },
    {
      label: 'Email',
      href: `mailto:?subject=${encodeURIComponent('Merry Christmas')}&body=${encodeURIComponent(`${MESSAGE}\n\n${url}`)}`,
      external: false,
    },
  ]

  return (
    <section className="share" aria-labelledby="share-heading">
      <p className="from" id="share-heading">
        SHARE THE LOVE
      </p>
      <div className="share-actions">
        {canNativeShare && (
          <button type="button" className="btn btn-primary" onClick={nativeShare}>
            Share
          </button>
        )}
        <button type="button" className="btn" onClick={copyLink}>
          Copy link
        </button>
        <button type="button" className="btn" onClick={shareToInstagram}>
          Instagram
        </button>
        {links.map((link) => (
          <a
            key={link.label}
            className="btn"
            href={link.href}
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noopener noreferrer' : undefined}
          >
            {link.label}
          </a>
        ))}
      </div>
      <p className="share-notice" role="status">
        {notice}
      </p>
    </section>
  )
}
