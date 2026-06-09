# Contours

A pattern library for voice agent interfaces — philosophy, industry references, distilled principles, and rule-breaking explorations.

Inspired by [Shape of AI](https://www.shapeof.ai/).

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## GitHub Pages

Static export deploys automatically on push to `main`.

Site URL: `https://dtrao100.github.io/contours/`

Test the Pages build locally:

```bash
npm run build:pages
npx serve out
```

## Editorial workflow

| File | Purpose |
|------|---------|
| `content/philosophy.json` | Personal answers — 6 phases, set `status` and `answer` |
| `content/references.json` | Industry shots — set `"approved": true` to vet |
| `content/patterns.json` | Named UX patterns (the canon) |
| `content/explorations.json` | Prototypes that break the rules |

## Routes

- `/` — Home
- `/philosophy` — Personal canon (6 phases, 17 questions)
- `/references` — Vetted industry references
- `/patterns` — Pattern index
- `/explorations` — Prototypes (including Cartesia ribbon waveform)

## License

MIT
