import Image from "next/image";
import { references } from "@/lib/content";

export default function ReferencesPage() {
  const approved = references.filter((r) => r.approved);
  const draft = references.filter((r) => !r.approved);

  return (
    <div className="mx-auto max-w-5xl px-6 py-14">
      <h1 className="font-[family-name:var(--font-syne)] text-3xl font-semibold tracking-tight text-zinc-900">
        References
      </h1>
      <p className="mt-3 max-w-2xl text-zinc-600">
        Industry shots before they become patterns. Flip{" "}
        <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs">
          approved
        </code>{" "}
        in{" "}
        <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs">
          content/references.json
        </code>{" "}
        to vet.
      </p>

      <Section title={`Approved (${approved.length})`} items={approved} />
      {draft.length > 0 && (
        <Section title={`Draft (${draft.length})`} items={draft} muted />
      )}
    </div>
  );
}

function Section({
  title,
  items,
  muted = false,
}: {
  title: string;
  items: (typeof references)[number][];
  muted?: boolean;
}) {
  return (
    <section className="mt-12">
      <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-zinc-400">
        {title}
      </h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((ref) => (
          <article
            key={ref.id}
            className={`overflow-hidden rounded-2xl border bg-white ${
              muted ? "border-zinc-100 opacity-70" : "border-zinc-200"
            }`}
          >
            <div className="relative aspect-[768/521] bg-zinc-100">
              <Image
                src={ref.image}
                alt={`${ref.product} — ${ref.name}`}
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 320px"
              />
            </div>
            <div className="space-y-2 p-4">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-medium text-zinc-900">{ref.product}</h3>
                <span className="shrink-0 text-[10px] uppercase tracking-wider text-zinc-400">
                  {ref.platform}
                </span>
              </div>
              <p className="text-sm text-zinc-500">{ref.note}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {ref.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] text-zinc-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {ref.sourceUrl && (
                <a
                  href={ref.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block pt-1 text-xs text-teal-700 underline decoration-teal-200 underline-offset-2"
                >
                  Source
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
