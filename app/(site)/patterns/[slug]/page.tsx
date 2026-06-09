import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  explorations,
  getPatternBySlug,
  getReferenceById,
  getRelatedPatterns,
  patterns,
} from "@/lib/content";
import type { PatternExample } from "@/lib/types";

export function generateStaticParams() {
  return patterns.map((p) => ({ slug: p.slug }));
}

const sections = [
  { id: "description", label: "Description" },
  { id: "design-considerations", label: "Design considerations" },
  { id: "related", label: "Related patterns" },
  { id: "examples", label: "Examples" },
] as const;

function PatternExamples({
  examples,
  fallbackReferenceIds,
}: {
  examples?: PatternExample[];
  fallbackReferenceIds: string[];
}) {
  const items =
    examples ??
    fallbackReferenceIds.map((referenceId) => ({ referenceId, caption: "" }));

  return (
    <div className="mt-6 grid gap-6 sm:grid-cols-2">
      {items.map(({ referenceId, caption }) => {
        const ref = getReferenceById(referenceId);
        if (!ref) return null;

        return (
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
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            </div>
            <figcaption className="p-5">
              <p className="font-medium text-zinc-900">{ref.product}</p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {caption || ref.note}
              </p>
              {ref.sourceUrl && (
                <a
                  href={ref.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sm text-teal-700 underline decoration-teal-200 underline-offset-2"
                >
                  View source
                </a>
              )}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

export default async function PatternPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pattern = getPatternBySlug(slug);
  if (!pattern) notFound();

  const related = getRelatedPatterns(pattern);
  const description = pattern.description ?? [pattern.definition];
  const designConsiderations = pattern.designConsiderations ?? [];
  const linkedExplorations = (pattern.explorationIds ?? [])
    .map((id) => explorations.find((e) => e.id === id))
    .filter(Boolean);

  const visibleSections = sections.filter((section) => {
    if (section.id === "related") return related.length > 0;
    return true;
  });

  return (
    <div className="mx-auto max-w-5xl px-6 py-14">
      <Link
        href="/patterns"
        className="text-sm text-zinc-500 transition-colors hover:text-zinc-800"
      >
        ← Patterns
      </Link>

      <header className="mt-8 border-b border-zinc-200 pb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
          {pattern.category}
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-syne)] text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
          {pattern.name}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-600">
          {pattern.definition}
        </p>

        <nav className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
          {visibleSections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="text-sm text-zinc-500 transition-colors hover:text-zinc-900"
            >
              {section.label}
            </a>
          ))}
        </nav>
      </header>

      <div className="mt-12 space-y-16">
        <section id="description">
          <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-zinc-400">
            Description
          </h2>
          <div className="mt-5 max-w-3xl space-y-4 text-base leading-relaxed text-zinc-700">
            {description.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {pattern.variations && pattern.variations.length > 0 && (
            <div className="mt-10">
              <h3 className="font-medium text-zinc-900">Pattern variations</h3>
              <ul className="mt-4 space-y-4">
                {pattern.variations.map((variation) => (
                  <li
                    key={variation.title}
                    className="rounded-xl border border-zinc-200 bg-white px-5 py-4"
                  >
                    <p className="font-medium text-zinc-900">{variation.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                      {variation.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {pattern.traits && pattern.traits.length > 0 && (
            <div className="mt-10">
              <h3 className="font-medium text-zinc-900">Common traits</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-700">
                {pattern.traits.map((trait) => (
                  <li key={trait}>{trait}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-10 rounded-xl border border-zinc-200 bg-zinc-50 px-5 py-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-zinc-400">
              When to use
            </h3>
            <p className="mt-2 max-w-3xl leading-relaxed text-zinc-700">
              {pattern.whenToUse}
            </p>
          </div>
        </section>

        <section id="design-considerations">
          <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-zinc-400">
            Design considerations
          </h2>
          <ul className="mt-6 max-w-3xl space-y-6">
            {designConsiderations.map((item) => (
              <li key={item.title} className="leading-relaxed text-zinc-700">
                <span className="font-medium text-zinc-900">{item.title}.</span>{" "}
                {item.body}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-zinc-400">
              Core principles
            </h3>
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
          </div>

          {pattern.antiPatterns && pattern.antiPatterns.length > 0 && (
            <div className="mt-10">
              <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-zinc-400">
                Anti-patterns
              </h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-zinc-600">
                {pattern.antiPatterns.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {related.length > 0 && (
          <section id="related">
            <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-zinc-400">
              Related patterns
            </h2>
            <ul className="mt-6 divide-y divide-zinc-200 border-y border-zinc-200">
              {related.map((relatedPattern) => (
                <li key={relatedPattern.slug}>
                  <Link
                    href={`/patterns/${relatedPattern.slug}`}
                    className="group block py-5"
                  >
                    <span className="font-medium text-zinc-900 group-hover:text-teal-700">
                      {relatedPattern.name}
                    </span>
                    <p className="mt-1 max-w-2xl text-sm text-zinc-500">
                      {relatedPattern.definition}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section id="examples">
          <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-zinc-400">
            Examples
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-zinc-500">
            Vetted industry references that illustrate this pattern in shipped
            products.
          </p>
          <PatternExamples
            examples={pattern.examples}
            fallbackReferenceIds={pattern.referenceIds}
          />
        </section>

        {linkedExplorations.length > 0 && (
          <section className="rounded-2xl border border-teal-200 bg-teal-50/50 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-teal-800/70">
              Explorations
            </h2>
            <p className="mt-2 text-sm text-teal-800/80">
              Prototypes that deliberately bend or break this pattern.
            </p>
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
    </div>
  );
}
