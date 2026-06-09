import Link from "next/link";

const links = [
  { href: "/philosophy", label: "Philosophy" },
  { href: "/patterns", label: "Patterns" },
  { href: "/references", label: "References" },
  { href: "/explorations", label: "Explorations" },
  { href: "/about", label: "About" },
];

export default function SiteNav() {
  return (
    <header className="border-b border-zinc-200 bg-white/90 backdrop-blur-sm sticky top-0 z-50">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="group">
          <span className="block font-[family-name:var(--font-syne)] text-lg font-semibold tracking-tight text-zinc-900">
            Contours
          </span>
          <span className="block text-[11px] uppercase tracking-[0.14em] text-zinc-400">
            UX patterns for voice agents
          </span>
        </Link>
        <nav className="flex flex-wrap items-center gap-5">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-zinc-600 transition-colors hover:text-zinc-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
