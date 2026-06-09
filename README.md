# Shape of Voice

A pattern library for voice agent interfaces — industry references, distilled principles, and rule-breaking explorations.

Inspired by [Shape of AI](https://www.shapeof.ai/).

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## GitHub Pages

Static export deploys automatically on push to `main`.

1. Create a GitHub repo named **`shape-of-voice`**
2. Push this project to `main`
3. In repo **Settings → Pages**, set source to **GitHub Actions**
4. Site URL: `https://<username>.github.io/shape-of-voice/`

Test the Pages build locally:

```bash
npm run build:pages
npx serve out
```

## Editorial workflow

| File | Purpose |
|------|---------|
| `content/references.json` | Industry shots — set `"approved": true` to vet |
| `content/patterns.json` | Named UX patterns (the canon) |
| `content/explorations.json` | Prototypes that break the rules |

## Routes

- `/` — Home
- `/references` — Vetted industry references
- `/patterns` — Pattern index
- `/explorations` — Prototypes (including Cartesia ribbon waveform)

## License

MIT
