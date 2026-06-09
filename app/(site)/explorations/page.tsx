import Link from "next/link";
import { explorations } from "@/lib/content";

export default function ExplorationsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-14">
      <h1 className="font-[family-name:var(--font-syne)] text-3xl font-semibold tracking-tight text-zinc-900">
        Explorations
      </h1>
      <p className="mt-3 max-w-2xl text-zinc-600">
        Rule-breaking prototypes. Each exploration links back to the patterns it
        bends or breaks.
      </p>

      <ul className="mt-10 space-y-4">
        {explorations.map((exp) => (
          <li key={exp.id}>
            <Link
              href={exp.href}
              className="block rounded-2xl border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-300"
            >
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-medium text-zinc-900">{exp.name}</h2>
                <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-zinc-500">
                  {exp.status}
                </span>
              </div>
              <p className="mt-2 text-sm text-zinc-500">{exp.description}</p>
              {exp.breaksPatterns && exp.breaksPatterns.length > 0 && (
                <p className="mt-3 text-xs text-zinc-400">
                  Breaks: {exp.breaksPatterns.join(", ")}
                </p>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
