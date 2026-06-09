import Link from "next/link";
import { getPhilosophyProgress, philosophy } from "@/lib/content";

export default function PhilosophyPage() {
  const progress = getPhilosophyProgress();

  return (
    <div className="mx-auto max-w-5xl px-6 py-14">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
        Personal canon
      </p>
      <h1 className="mt-4 font-[family-name:var(--font-syne)] text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
        Philosophy
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-600">
        {philosophy.intro}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-zinc-500">
        <span>
          <span className="font-medium text-zinc-900 tabular-nums">
            {progress.answered}
          </span>{" "}
          of{" "}
          <span className="tabular-nums">{progress.total}</span> answered
        </span>
        {progress.draft > 0 && (
          <span>
            <span className="font-medium text-zinc-700 tabular-nums">
              {progress.draft}
            </span>{" "}
            in draft
          </span>
        )}
        <span className="text-zinc-400">
          Edit{" "}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-zinc-700">
            content/philosophy.json
          </code>
        </span>
      </div>

      <div className="mt-14 space-y-6">
        {philosophy.phases.map((phase) => {
          const answered = phase.questions.filter(
            (q) => q.status === "answered",
          ).length;
          const total = phase.questions.length;

          return (
            <Link
              key={phase.id}
              href={`/philosophy/${phase.id}`}
              className="group block rounded-2xl border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-300"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                    Phase {phase.number} · {phase.subtitle}
                  </p>
                  <h2 className="mt-2 font-[family-name:var(--font-syne)] text-xl font-semibold text-zinc-900 group-hover:text-teal-800">
                    {phase.title}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-500">
                    {phase.intro}
                  </p>
                </div>
                <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 tabular-nums">
                  {answered}/{total}
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      <section className="mt-16 rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
        <h2 className="font-[family-name:var(--font-syne)] text-lg font-semibold text-zinc-900">
          How to answer
        </h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-zinc-600">
          <li>Work phase by phase — fundamentals first.</li>
          <li>
            Write your answer in{" "}
            <code className="rounded bg-white px-1 py-0.5 text-xs">
              answer
            </code>{" "}
            and set{" "}
            <code className="rounded bg-white px-1 py-0.5 text-xs">
              status
            </code>{" "}
            to <code className="rounded bg-white px-1 py-0.5 text-xs">draft</code>{" "}
            or <code className="rounded bg-white px-1 py-0.5 text-xs">answered</code>.
          </li>
          <li>
            Link industry examples in patterns and references as you go — the
            canon grows from your answers.
          </li>
        </ol>
      </section>
    </div>
  );
}
