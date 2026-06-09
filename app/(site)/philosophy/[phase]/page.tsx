import Link from "next/link";
import { notFound } from "next/navigation";
import { getPatternBySlug, philosophy } from "@/lib/content";

export function generateStaticParams() {
  return philosophy.phases.map((p) => ({ phase: p.id }));
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    open: "bg-zinc-100 text-zinc-600",
    draft: "bg-amber-50 text-amber-800",
    answered: "bg-teal-50 text-teal-800",
  } as const;

  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide ${styles[status as keyof typeof styles] ?? styles.open}`}
    >
      {status}
    </span>
  );
}

export default async function PhilosophyPhasePage({
  params,
}: {
  params: Promise<{ phase: string }>;
}) {
  const { phase: phaseId } = await params;
  const phase = philosophy.phases.find((p) => p.id === phaseId);
  if (!phase) notFound();

  const prev = philosophy.phases.find((p) => p.number === phase.number - 1);
  const next = philosophy.phases.find((p) => p.number === phase.number + 1);

  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <Link
        href="/philosophy"
        className="text-sm text-zinc-500 transition-colors hover:text-zinc-800"
      >
        ← Philosophy
      </Link>

      <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
        Phase {phase.number} · {phase.subtitle}
      </p>
      <h1 className="mt-2 font-[family-name:var(--font-syne)] text-3xl font-semibold tracking-tight text-zinc-900">
        {phase.title}
      </h1>
      <p className="mt-4 leading-relaxed text-zinc-600">{phase.intro}</p>

      <div className="mt-12 space-y-14">
        {phase.questions.map((question, index) => {
          const related = (question.relatedPatternSlugs ?? [])
            .map((slug) => getPatternBySlug(slug))
            .filter(Boolean);

          return (
            <article
              key={question.id}
              id={question.id}
              className="scroll-mt-24 border-t border-zinc-200 pt-10 first:border-t-0 first:pt-0"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
                  Q{index + 1}
                </span>
                <StatusBadge status={question.status} />
                {question.shapeOfAiParallel && (
                  <span className="text-xs text-zinc-400">
                    ↔ Shape of AI: {question.shapeOfAiParallel}
                  </span>
                )}
              </div>

              <h2 className="mt-4 text-xl font-medium leading-snug text-zinc-900">
                {question.prompt}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-500">
                {question.context}
              </p>

              <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6">
                {question.answer ? (
                  <div className="prose prose-sm max-w-none text-zinc-700">
                    {question.answer.split("\n\n").map((para, i) => (
                      <p key={i} className="mb-3 last:mb-0 leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm italic text-zinc-400">
                    Not answered yet — add your response in{" "}
                    <code className="rounded bg-zinc-50 px-1 py-0.5 text-xs not-italic text-zinc-600">
                      content/philosophy.json
                    </code>
                  </p>
                )}
              </div>

              {related.length > 0 && (
                <div className="mt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
                    Related patterns
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {related.map(
                      (pattern) =>
                        pattern && (
                          <li key={pattern.slug}>
                            <Link
                              href={`/patterns/${pattern.slug}`}
                              className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-white"
                            >
                              {pattern.name}
                            </Link>
                          </li>
                        ),
                    )}
                  </ul>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <nav className="mt-16 flex justify-between gap-4 border-t border-zinc-200 pt-8 text-sm">
        {prev ? (
          <Link
            href={`/philosophy/${prev.id}`}
            className="text-zinc-600 hover:text-zinc-900"
          >
            ← Phase {prev.number}: {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/philosophy/${next.id}`}
            className="text-right text-zinc-600 hover:text-zinc-900"
          >
            Phase {next.number}: {next.title} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </div>
  );
}
