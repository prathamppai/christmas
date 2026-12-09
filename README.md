# Christmas · Bablade Studios

A scroll-driven Christmas greeting. The greeting sits on the left, and a tree
turns on the right as you scroll through a 300-frame sequence.

## Run it

```bash
npm install
npm run dev
```

## Adding the tree frames

Put the frames in `public/frames/`, named sequentially:

```
public/frames/001.png
public/frames/002.png
…
public/frames/300.png
```

No code changes are needed. The site loads frames in the background, skips any
that are missing, and always draws the nearest frame that has loaded.

If you ever use a different number of frames, change `FRAME_COUNT` in
`src/lib/frameLoader.js`.

## Structure

- `src/App.jsx`: scroll progress and the sticky scene
- `src/components/TreeSequence.jsx`: canvas renderer for the frame sequence
- `src/components/Greeting.jsx`: the message (desktop and mobile layouts)
- `src/lib/frameLoader.js`: frame preloading and fallback logic
- `src/index.css`: styles and responsive layout
