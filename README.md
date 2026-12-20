# The Fifth Chair

Psychological thriller noir game: five people around a table, one is an AI. Find them.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build

```bash
npm run build
```

## Character facts (keeping clues fair)

Each character has one *anchor fact* that real people repeat consistently and the
machine gets quietly wrong, for example Mara's brother is **Marcus** on her phone,
letter and in the chat, but the machine also calls him **Danny** out loud.

- Humans must never say a slip name, and must repeat the true name in the chat, in
  every phone variant, and in the letter or hiding clue.
- The machine's lines must contain both the true name and a slip, and its chat must
  name the anchor so players have something to compare its probes against.

The anchors live at the top of `scripts/check-facts.mjs`. Run `npm run check:facts`
after editing any character lines; it fails if a human line drifts or an anchor goes missing.
