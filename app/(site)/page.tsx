import Link from "next/link";
import {
  getApprovedReferences,
  getPatternsByCategory,
  patternCategories,
  patterns,
} from "@/lib/content";

export default function HomePage() {
  const approvedCount = getApprovedReferences().length;
  const visualizers = getPatternsByCategory("visualizers");

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
        Pattern library
      </p>
      <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-syne)] text-4xl font-semibold leading-[1.1] tracking-tight text-zinc-900 sm:text-5xl">
        How voice agent interfaces should look, feel, and behave.
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600">
        The rise of realtime voice agents needs a shared vocabulary — not
        another component dump. Contours collects industry references,
        distills patterns you approve, then documents where we break the rules.
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/references"
          className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
        >
          Browse {approvedCount} vetted references
        </Link>
        <Link
          href="/philosophy"
          className="rounded-full border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-400"
        >
          Start philosophy
        </Link>
        <Link
          href="/patterns"
          className="rounded-full border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-400"
        >
          Read {patterns.length} patterns
        </Link>
      </div>

      <section className="mt-20">
        <h2 className="font-[family-name:var(--font-syne)] text-2xl font-semibold text-zinc-900">
          Visualizers
        </h2>
        <p className="mt-2 max-w-xl text-sm text-zinc-500">
          Named patterns distilled from shipped products — same spirit as{" "}
          <a
            href="https://www.shapeof.ai/"
            className="underline decoration-zinc-300 underline-offset-2"
          >
            Shape of AI
          </a>
          , scoped to voice surfaces.
        </p>
        <ul className="mt-8 divide-y divide-zinc-200 border-y border-zinc-200">
          {visualizers.map((pattern) => (
            <li key={pattern.slug}>
              <Link
                href={`/patterns/${pattern.slug}`}
                className="group flex flex-col gap-1 py-5 transition-colors sm:flex-row sm:items-baseline sm:justify-between"
              >
                <span className="font-medium text-zinc-900 group-hover:text-teal-700">
                  {pattern.name}
                </span>
                <span className="max-w-xl text-sm text-zinc-500">
                  {pattern.definition}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 grid gap-6 sm:grid-cols-3">
        {patternCategories.map((cat) => (
          <div
            key={cat.id}
            className="rounded-2xl border border-zinc-200 bg-white p-6"
          >
            <h3 className="font-medium text-zinc-900">{cat.label}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">
              {cat.description}
            </p>
            <p className="mt-4 text-xs text-zinc-400">
              {getPatternsByCategory(cat.id).length} patterns
            </p>
          </div>
        ))}
      </section>

      <section className="mt-16 rounded-2xl border border-zinc-200 bg-white p-8">
        <h2 className="font-[family-name:var(--font-syne)] text-xl font-semibold text-zinc-900">
          How this works
        </h2>
        <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              step: "01",
              title: "Philosophy",
              body: "Answer the hard questions in your own words — mission, trust, agency.",
            },
            {
              step: "02",
              title: "References",
              body: "Agent + Mobbin pull industry shots. You vet what counts.",
            },
            {
              step: "03",
              title: "Patterns",
              body: "Approved refs become named principles — the canon.",
            },
            {
              step: "04",
              title: "Explorations",
              body: "Break the rules on purpose. Prototypes live here.",
            },
          ].map((item) => (
            <li key={item.step} className="list-none">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                {item.step}
              </span>
              <h3 className="mt-2 font-medium text-zinc-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
