export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <h1 className="font-[family-name:var(--font-syne)] text-3xl font-semibold tracking-tight text-zinc-900">
        About
      </h1>
      <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed">
        <p>
          <strong className="font-medium text-zinc-900">Contours</strong>{" "}
          is a pattern library for voice agent interfaces — visualizers, session
          states, chrome, and trust cues.
        </p>
        <p>
          It&apos;s inspired by{" "}
          <a
            href="https://www.shapeof.ai/"
            className="text-teal-800 underline decoration-teal-200 underline-offset-2"
          >
            Shape of AI
          </a>
          , but adds a visible research layer: industry references you vet before
          they become canon.
        </p>
        <h2 className="pt-4 font-[family-name:var(--font-syne)] text-xl font-semibold text-zinc-900">
          What exists already
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-sm">
          <li>
            <a href="https://vui.guide/" className="underline">
              VUI Guide
            </a>{" "}
            — voice UI style guide (Alexa-era, less agent-visualizer focused)
          </li>
          <li>
            <a href="https://patterns.opendialog.ai/" className="underline">
              OpenDialog Patterns
            </a>{" "}
            — conversational dialog patterns, not visual UI
          </li>
          <li>
            Component libraries:{" "}
            <a href="https://ui.deepgram.com/" className="underline">
              Deepgram UI
            </a>
            , LiveKit Agents UI, ElevenLabs UI, orb-ui — code, not pattern canon
          </li>
        </ul>
        <p className="text-sm">
          None of these combine vetted industry references → named principles →
          intentional rule-breaking. That&apos;s the gap this project fills.
        </p>
        <h2 className="pt-4 font-[family-name:var(--font-syne)] text-xl font-semibold text-zinc-900">
          Editorial workflow
        </h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm">
          <li>You answer phases in <code>content/philosophy.json</code> — fundamentals first</li>
          <li>Agent ingests candidates into <code>content/references.json</code></li>
          <li>You set <code>approved: true</code> and edit notes</li>
          <li>Patterns in <code>content/patterns.json</code> link to approved refs</li>
          <li>Explorations prototype what breaks the canon</li>
        </ol>
      </div>
    </div>
  );
}
