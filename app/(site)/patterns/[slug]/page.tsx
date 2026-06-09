import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  explorations,
  getPatternBySlug,
  getReferenceById,
  patterns,
} from "@/lib/content";

export function generateStaticParams() {
  return patterns.map((p) => ({ slug: p.slug }));
}

export default async function PatternPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pattern = getPatternBySlug(slug);
  if (!pattern) notFound();

  const refs = pattern.referenceIds
    .map((id) => getReferenceById(id))
    .filter(Boolean);
  const linkedExplorations = (pattern.explorationIds ?? [])
    .map((id) => explorations.find((e) => e.id === id))
    .filter(Boolean);

  return (
    <div className="mx-auto max-w-5xl px-6 py-14">
      <Link
        href="/patterns"
        className="text-sm text-zinc-500 transition-colors hover:text-zinc-800"
      >
        ← Patterns
      </Link>

      <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
        {pattern.category}
      </p>
      <h1 className="mt-2 font-[family-name:var(--font-syne)] text-4xl font-semibold tracking-tight text-zinc-900">
        {pattern.name}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-zinc-600">{pattern.definition}</p>

      <section className="mt-10">
        <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-zinc-400">
          When to use
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-zinc-700">
          {pattern.whenToUse}
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-zinc-400">
          Principles
        </h2>
        <ul className="mt-4 space-y-3">
          {pattern.principles.map((principle) => (
            <li
              key={principle}
              className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm leading-relaxed text-zinc-700"
            >
              {principle}
            </li>
          ))}
        </ul>
      </section>

      {pattern.antiPatterns && pattern.antiPatterns.length > 0 && (
        <section className="mt-10">
          <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-zinc-400">
            Anti-patterns
          </h2>
          <ul className="mt-4 space-y-2">
            {pattern.antiPatterns.map((item) => (
              <li key={item} className="text-sm text-zinc-500">
                {item}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-12">
        <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-zinc-400">
          Industry references
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {refs.map(
            (ref) =>
              ref && (
                <figure
                  key={ref.id}
                  className="overflow-hidden rounded-2xl border border-zinc-200 bg-white"
                >
                  <div className="relative aspect-[768/521] bg-zinc-100">
                    <Image
                      src={ref.image}
                      alt={ref.product}
                      fill
                      className="object-cover object-top"
                      sizes="320px"
                    />
                  </div>
                  <figcaption className="p-4">
                    <p className="font-medium text-zinc-900">{ref.product}</p>
                    <p className="mt-1 text-sm text-zinc-500">{ref.note}</p>
                  </figcaption>
                </figure>
              ),
          )}
        </div>
      </section>

      {linkedExplorations.length > 0 && (
        <section className="mt-12 rounded-2xl border border-teal-200 bg-teal-50/50 p-6">
          <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-teal-800/70">
            Explorations
          </h2>
          <ul className="mt-4 space-y-2">
            {linkedExplorations.map(
              (exp) =>
                exp && (
                  <li key={exp.id}>
                    <Link
                      href={exp.href}
                      className="font-medium text-teal-900 underline decoration-teal-300 underline-offset-2"
                    >
                      {exp.name}
                    </Link>
                    <p className="text-sm text-teal-800/80">{exp.description}</p>
                  </li>
                ),
            )}
          </ul>
        </section>
      )}
    </div>
  );
}
