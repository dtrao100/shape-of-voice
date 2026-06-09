import SiteNav from "@/app/components/site/SiteNav";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-full bg-[#fafafa] text-zinc-900">
      <SiteNav />
      <main>{children}</main>
      <footer className="border-t border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-10 text-sm text-zinc-500">
          <p>
            Inspired by{" "}
            <a
              href="https://www.shapeof.ai/"
              className="underline decoration-zinc-300 underline-offset-2 hover:text-zinc-800"
            >
              Shape of AI
            </a>
            . References vetted in{" "}
            <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-zinc-700">
              content/references.json
            </code>
            .
          </p>
          <p className="text-xs text-zinc-400">
            Philosophy → References → Patterns → Explorations
          </p>
        </div>
      </footer>
    </div>
  );
}
