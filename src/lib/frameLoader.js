// Frame sequence loader.
//
// Frames live in public/frames as 001.png … 300.png. To change how many
// frames the site expects, update FRAME_COUNT below. Missing frames are
// skipped gracefully: the tree always draws the nearest frame that loaded.

export const FRAME_COUNT = 300

const PAD_LENGTH = 3
const CONCURRENCY = 6

export function framePath(index) {
  const name = String(index + 1).padStart(PAD_LENGTH, '0')
  return `${import.meta.env.BASE_URL}frames/${name}.png`
}

export function createFrameLoader({
  count = FRAME_COUNT,
  concurrency = CONCURRENCY,
  onUpdate,
} = {}) {
  const images = new Array(count).fill(null)
  const states = new Array(count).fill('pending') // 'pending' | 'loaded' | 'missing'

  let loaded = 0
  let missing = 0
  let next = 0
  let active = 0
  let cancelled = false

  const emit = () => {
    onUpdate?.({ loaded, missing, done: loaded + missing === count })
  }

  function pump() {
    while (!cancelled && active < concurrency && next < count) {
      const index = next++
      active++
      loadOne(index)
    }
  }

  function settle(index, img) {
    if (cancelled) return
    if (img) {
      images[index] = img
      states[index] = 'loaded'
      loaded++
    } else {
      states[index] = 'missing'
      missing++
    }
    active--
    pump()
    emit()
  }

  function loadOne(index) {
    const img = new Image()
    img.decoding = 'async'
    img.src = framePath(index)
    // decode() resolves only once the frame is ready to paint, which avoids
    // blank or flickering frames. A 404 rejects and marks the frame missing.
    img.decode().then(
      () => settle(index, img),
      () => settle(index, null),
    )
  }

  return {
    start() {
      pump()
    },
    cancel() {
      cancelled = true
    },
    frame(index) {
      return images[index]
    },
    // Returns the index of the requested frame, or the nearest loaded
    // neighbour while it is still loading or missing. Returns -1 if none.
    nearestLoaded(index) {
      if (states[index] === 'loaded') return index
      for (let distance = 1; distance < count; distance++) {
        const before = index - distance
        const after = index + distance
        if (before >= 0 && states[before] === 'loaded') return before
        if (after < count && states[after] === 'loaded') return after
      }
      return -1
    },
  }
}
