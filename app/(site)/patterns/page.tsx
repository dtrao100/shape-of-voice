import Link from "next/link";
import { patternCategories, patterns } from "@/lib/content";

export default function PatternsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-14">
      <h1 className="font-[family-name:var(--font-syne)] text-3xl font-semibold tracking-tight text-zinc-900">
        Patterns
      </h1>
      <p className="mt-3 max-w-2xl text-zinc-600">
        The canon — named UX patterns for voice agent surfaces, each tied to
        vetted references.
      </p>

      {patternCategories.map((category) => {
        const items = patterns.filter((p) => p.category === category.id);
        if (items.length === 0) return null;

        return (
          <section key={category.id} className="mt-12">
            <h2 className="font-[family-name:var(--font-syne)] text-xl font-semibold text-zinc-900">
              {category.label}
            </h2>
            <p className="mt-1 text-sm text-zinc-500">{category.description}</p>
            <ul className="mt-6 divide-y divide-zinc-200 border-y border-zinc-200">
              {items.map((pattern) => (
                <li key={pattern.slug}>
                  <Link
                    href={`/patterns/${pattern.slug}`}
                    className="group block py-5"
                  >
                    <span className="font-medium text-zinc-900 group-hover:text-teal-700">
                      {pattern.name}
                    </span>
                    <p className="mt-1 text-sm text-zinc-500">
                      {pattern.definition}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
